// ============================================================
// ARCHIVO:    src/schedules/schedule.view.ts
// FUNCIÓN:    pantalla semanal de Kairo. Pinta la rejilla, la agenda móvil, el resumen,
//             el aviso de choques y los diálogos de crear/ver un evento.
// CONTIENE:   estado de la semana visible, filtro de búsqueda, cálculo de posiciones,
//             detección de choques, exportación .ics y manejo de los diálogos.
// ASIGNACIÓN: Sprint 2 · vista de la funcionalidad src/schedules (reemplaza task.view.ts).
// EJECUTA:    startScheduleView(), llamada desde src/app/web/main.ts.
// DÓNDE CAMBIAR: los datos de ejemplo están en schedule.demo.ts; los tipos en
//                schedule.model.ts. Cuando exista la API, cambia `events` por una carga
//                desde schedule.api.ts sin tocar el HTML. Los textos de la interfaz
//                están en index.html; los estilos en styles.css.
// ============================================================
import { BASE_WEEK, COURSES, DEMO_EVENTS } from './schedule.demo.ts';
import {
  EVENT_COLOR,
  EVENT_KIND_LABEL,
  type EventColor,
  type EventKind,
  type ScheduleEvent,
} from './schedule.model.ts';

const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const DAY_LONG = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const MONTHS_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_LONG = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const HOURS = Array.from({ length: 15 }, (_, index) => index + 7);
const DAY_MS = 86_400_000;

type PlacedEvent = {
  event: ScheduleEvent;
  date: Date;
  dateKey: string;
  start: number;
  end: number;
};

type LaneInfo = { lane: number; lanes: number };

type Conflict = {
  first: PlacedEvent;
  second: PlacedEvent;
  minutes: number;
};

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function startOfWeek(date: Date): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  copy.setDate(copy.getDate() - ((copy.getDay() + 6) % 7));
  return copy;
}

function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatWeekRange(weekStart: Date): string {
  const weekEnd = addDays(weekStart, 6);
  const startMonth = MONTHS_SHORT[weekStart.getMonth()];
  const endMonth = MONTHS_SHORT[weekEnd.getMonth()];
  if (weekStart.getMonth() === weekEnd.getMonth()) {
    return `${weekStart.getDate()} ${startMonth} – ${weekEnd.getDate()} ${endMonth} ${weekEnd.getFullYear()}`;
  }
  return `${weekStart.getDate()} ${startMonth} – ${weekEnd.getDate()} ${endMonth} ${weekEnd.getFullYear()}`;
}

function formatLongDay(date: Date): string {
  return `${DAY_LONG[(date.getDay() + 6) % 7]}, ${date.getDate()} de ${MONTHS_LONG[date.getMonth()]}`;
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatRange(start: string, end: string): string {
  return `${start} – ${end}`;
}

function formatDuration(minutes: number): string {
  if (minutes === 60) return '1 hora';
  if (minutes > 60) {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest === 0 ? `${hours} horas` : `${hours} h ${rest} min`;
  }
  return `${minutes} minutos`;
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function escapeHTML(value: string): string {
  const replacements: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, (character) => replacements[character] ?? character);
}

function instanceKey(instance: PlacedEvent): string {
  return `${instance.event.id}@${instance.dateKey}`;
}

function colorForKind(kind: EventKind): EventColor {
  if (kind === 'exam') return 'rose';
  if (kind === 'delivery') return 'amber';
  if (kind === 'study') return 'teal';
  return 'indigo';
}

function safeKind(value: string): EventKind {
  if (value === 'exam' || value === 'delivery' || value === 'study') return value;
  return 'class';
}

function conflictsFor(instances: PlacedEvent[]): Conflict[] {
  const conflicts: Conflict[] = [];
  for (let first = 0; first < instances.length; first += 1) {
    for (let second = first + 1; second < instances.length; second += 1) {
      const a = instances[first];
      const b = instances[second];
      if (!a || !b || a.dateKey !== b.dateKey) continue;
      const overlap = Math.min(a.end, b.end) - Math.max(a.start, b.start);
      if (overlap > 0) conflicts.push({ first: a, second: b, minutes: overlap });
    }
  }
  return conflicts;
}

function assignLanes(instances: PlacedEvent[]): Map<string, LaneInfo> {
  const sorted = [...instances].sort((a, b) => a.start - b.start || a.end - b.end);
  const result = new Map<string, LaneInfo>();
  let group: PlacedEvent[] = [];
  let groupEnd = -1;

  function flush(): void {
    const laneEnds: number[] = [];
    for (const item of group) {
      let lane = laneEnds.findIndex((end) => end <= item.start);
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(item.end);
      } else {
        laneEnds[lane] = item.end;
      }
      result.set(instanceKey(item), { lane, lanes: 0 });
    }
    const lanes = laneEnds.length;
    for (const item of group) {
      const info = result.get(instanceKey(item));
      if (info) info.lanes = lanes;
    }
    group = [];
    groupEnd = -1;
  }

  for (const item of sorted) {
    if (group.length > 0 && item.start >= groupEnd) flush();
    group.push(item);
    groupEnd = Math.max(groupEnd, item.end);
  }
  flush();
  return result;
}

function instancesForWeek(weekStart: Date, source: ScheduleEvent[]): PlacedEvent[] {
  const weekEnd = addDays(weekStart, 7);
  const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
  return source.flatMap((event) => {
    const date = event.date ? parseDateKey(event.date) : days[event.day];
    if (!date || date < weekStart || date >= weekEnd) return [];
    return [
      {
        event,
        date,
        dateKey: formatDateKey(date),
        start: toMinutes(event.start),
        end: toMinutes(event.end),
      },
    ];
  });
}

function matchesQuery(instance: PlacedEvent, term: string): boolean {
  if (!term) return true;
  const haystack = normalize(
    `${instance.event.title} ${instance.event.course} ${instance.event.room} ${instance.event.teacher}`,
  );
  return haystack.includes(normalize(term));
}

export function startScheduleView(): void {
  const weekView = byId<HTMLDivElement>('weekView');
  const mobileAgenda = byId<HTMLDivElement>('mobileAgenda');
  const weekCount = byId<HTMLParagraphElement>('weekCount');
  const dateLabel = document.querySelector<HTMLButtonElement>('[data-today]');
  const weekTitle = byId<HTMLHeadingElement>('weekTitle');
  const search = byId<HTMLInputElement>('search');
  const statCourses = byId<HTMLElement>('statCourses');
  const statCredits = byId<HTMLElement>('statCredits');
  const statConflicts = byId<HTMLElement>('statConflicts');
  const conflictBanner = byId<HTMLElement>('conflictBanner');
  const conflictText = byId<HTMLParagraphElement>('conflictText');
  const conflictButton = byId<HTMLButtonElement>('conflictButton');
  const eventDialog = byId<HTMLDialogElement>('eventDialog');
  const eventForm = byId<HTMLFormElement>('eventForm');
  const eventDay = byId<HTMLSelectElement>('eventDay');
  const eventError = byId<HTMLParagraphElement>('eventError');
  const detailDialog = byId<HTMLDialogElement>('detailDialog');
  const detailKicker = byId<HTMLParagraphElement>('detailKicker');
  const detailTitle = byId<HTMLHeadingElement>('detailTitle');
  const detailWhen = byId<HTMLElement>('detailWhen');
  const detailRoom = byId<HTMLElement>('detailRoom');
  const detailTeacher = byId<HTMLElement>('detailTeacher');
  const detailCourse = byId<HTMLElement>('detailCourse');
  const detailConflict = byId<HTMLParagraphElement>('detailConflict');
  const toast = byId<HTMLDivElement>('toast');

  let events: ScheduleEvent[] = [...DEMO_EVENTS];
  let weekOffset = 0;
  let searchTerm = '';
  let allInstances: PlacedEvent[] = [];
  let visibleInstances: PlacedEvent[] = [];
  let currentConflicts: Conflict[] = [];
  let selected: PlacedEvent | null = null;
  let toastTimer: number | undefined;

  function currentWeekStart(): Date {
    return startOfWeek(addDays(BASE_WEEK, weekOffset * 7));
  }

  function showToast(message: string): void {
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer !== undefined) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      toastTimer = undefined;
    }, 3200);
  }

  function renderWeek(weekStart: Date, instances: PlacedEvent[], conflictIds: Set<string>): void {
    weekView.replaceChildren();
    const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
    const todayKey = formatDateKey(new Date());

    const head = document.createElement('div');
    head.className = 'week-head';
    const timeHead = document.createElement('div');
    timeHead.className = 'time-head';
    head.append(timeHead);

    days.forEach((date, index) => {
      const dayHead = document.createElement('div');
      dayHead.className = 'day-head';
      if (formatDateKey(date) === todayKey) dayHead.classList.add('is-today');
      const name = document.createElement('span');
      name.textContent = DAY_NAMES[index];
      const number = document.createElement('strong');
      number.textContent = String(date.getDate());
      dayHead.append(name, number);
      head.append(dayHead);
    });

    const body = document.createElement('div');
    body.className = 'week-body';
    const axis = document.createElement('div');
    axis.className = 'time-axis';
    for (const hour of HOURS) {
      const slot = document.createElement('div');
      slot.className = 'time-slot';
      slot.textContent = `${pad(hour)}:00`;
      axis.append(slot);
    }
    body.append(axis);

    days.forEach((date, index) => {
      const column = document.createElement('div');
      column.className = 'day-column';
      if (formatDateKey(date) === todayKey) column.classList.add('is-today');
      column.dataset.day = String(index);
      const dayInstances = instances.filter((instance) => instance.dateKey === formatDateKey(date));
      const lanes = assignLanes(dayInstances);

      for (const instance of dayInstances) {
        const lane = lanes.get(instanceKey(instance)) ?? { lane: 0, lanes: 1 };
        column.append(createEventButton(instance, lane, conflictIds.has(instanceKey(instance))));
      }
      body.append(column);
    });

    weekView.append(head, body);
    if (instances.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'week-empty';
      empty.textContent = searchTerm
        ? `No hay eventos que coincidan con “${searchTerm}”.`
        : 'No hay eventos en esta semana.';
      weekView.append(empty);
    }
  }

  function createEventButton(instance: PlacedEvent, lane: LaneInfo, isConflict: boolean): HTMLButtonElement {
    const { event } = instance;
    const color = EVENT_COLOR[event.color];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = isConflict ? 'event is-conflict' : 'event';
    button.style.setProperty('--top', `${((instance.start - 420) / 60) * 56}px`);
    button.style.setProperty('--height', `${Math.max(28, ((instance.end - instance.start) / 60) * 56 - 2)}px`);
    button.style.setProperty('--lane', String(lane.lane));
    button.style.setProperty('--lanes', String(lane.lanes));
    button.style.setProperty('--event-line', color.line);
    button.style.setProperty('--event-bg', color.soft);
    button.setAttribute(
      'aria-label',
      `${event.title}, ${formatLongDay(instance.date)}, ${formatRange(event.start, event.end)}, ${event.room}${isConflict ? '. Tiene un choque de horario.' : ''}`,
    );
    button.innerHTML = `
      <span class="event-time">${escapeHTML(formatRange(event.start, event.end))}</span>
      <strong>${escapeHTML(event.title)}</strong>
      ${instance.end - instance.start >= 45 ? `<small>${escapeHTML(event.room)}</small>` : ''}
    `;
    button.addEventListener('click', () => openDetail(instance));
    return button;
  }

  function renderMobile(weekStart: Date, instances: PlacedEvent[], conflictIds: Set<string>): void {
    mobileAgenda.replaceChildren();
    const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
    let hasEvents = false;

    days.forEach((date, index) => {
      const dayInstances = instances
        .filter((instance) => instance.dateKey === formatDateKey(date))
        .sort((a, b) => a.start - b.start);
      if (dayInstances.length === 0) return;
      hasEvents = true;

      const section = document.createElement('section');
      section.className = 'agenda-day';
      const title = document.createElement('h3');
      title.textContent = `${DAY_NAMES[index]} ${date.getDate()} · ${MONTHS_SHORT[date.getMonth()]}`;
      if (formatDateKey(date) === formatDateKey(new Date())) {
        const today = document.createElement('span');
        today.textContent = ' · hoy';
        title.append(today);
      }
      section.append(title);

      for (const instance of dayInstances) {
        const { event } = instance;
        const color = EVENT_COLOR[event.color];
        const button = document.createElement('button');
        button.type = 'button';
        button.className = conflictIds.has(instanceKey(instance))
          ? 'agenda-event is-conflict'
          : 'agenda-event';
        button.style.setProperty('--event-line', color.line);
        button.innerHTML = `
          <time>${escapeHTML(formatRange(event.start, event.end))}</time>
          <span><strong>${escapeHTML(event.title)}</strong><small>${escapeHTML(event.room)} · ${escapeHTML(EVENT_KIND_LABEL[event.kind])}</small></span>
        `;
        button.setAttribute(
          'aria-label',
          `${event.title}, ${formatLongDay(instance.date)}, ${formatRange(event.start, event.end)}, ${event.room}`,
        );
        button.addEventListener('click', () => openDetail(instance));
        section.append(button);
      }
      mobileAgenda.append(section);
    });

    if (!hasEvents) {
      const empty = document.createElement('p');
      empty.className = 'week-empty';
      empty.textContent = searchTerm ? 'No hay eventos para esa búsqueda.' : 'No hay eventos en esta semana.';
      mobileAgenda.append(empty);
    }
  }

  function renderSummary(instances: PlacedEvent[], conflicts: Conflict[]): void {
    const courseNames = new Set(instances.map((instance) => instance.event.course));
    const activeCourses = COURSES.filter((course) => courseNames.has(course.name));
    statCourses.textContent = String(activeCourses.length);
    statCredits.textContent = String(activeCourses.reduce((total, course) => total + course.credits, 0));
    statConflicts.textContent = String(conflicts.length);

    const firstConflict = conflicts[0];
    if (!firstConflict) {
      conflictBanner.hidden = true;
      conflictText.textContent = '';
      return;
    }

    const extra = conflicts.length > 1 ? ` Hay ${conflicts.length} choques en total.` : '';
    conflictBanner.hidden = false;
    conflictText.textContent =
      `${firstConflict.first.event.title} (${formatRange(firstConflict.first.event.start, firstConflict.first.event.end)}) ` +
      `se cruza con ${firstConflict.second.event.title} ` +
      `(${formatRange(firstConflict.second.event.start, firstConflict.second.event.end)}) ` +
      `durante ${formatDuration(firstConflict.minutes)}.${extra}`;
  }

  function render(): void {
    const weekStart = currentWeekStart();
    allInstances = instancesForWeek(weekStart, events);
    visibleInstances = allInstances.filter((instance) => matchesQuery(instance, searchTerm));
    currentConflicts = conflictsFor(allInstances);
    const conflictIds = new Set(
      currentConflicts.flatMap((conflict) => [instanceKey(conflict.first), instanceKey(conflict.second)]),
    );

    const range = formatWeekRange(weekStart);
    if (dateLabel) dateLabel.textContent = range;
    weekTitle.textContent = range;
    weekCount.textContent = searchTerm
      ? `${visibleInstances.length} eventos para “${searchTerm}”`
      : `${allInstances.length} eventos en la semana`;

    renderWeek(weekStart, visibleInstances, conflictIds);
    renderMobile(weekStart, visibleInstances, conflictIds);
    renderSummary(allInstances, currentConflicts);
  }

  function openDetail(instance: PlacedEvent): void {
    const { event } = instance;
    selected = instance;
    detailKicker.textContent = `${EVENT_KIND_LABEL[event.kind]} · ${event.course}`;
    detailTitle.textContent = event.title;
    detailWhen.textContent = `${formatLongDay(instance.date)} · ${formatRange(event.start, event.end)}`;
    detailRoom.textContent = event.room;
    detailTeacher.textContent = event.teacher;
    detailCourse.textContent = event.course;

    const conflict = currentConflicts.find(
      (item) =>
        (item.first.event.id === event.id && item.first.dateKey === instance.dateKey) ||
        (item.second.event.id === event.id && item.second.dateKey === instance.dateKey),
    );

    if (conflict) {
      const other = conflict.first.event.id === event.id ? conflict.second : conflict.first;
      detailConflict.hidden = false;
      detailConflict.textContent =
        `Se cruza con ${other.event.title} (${formatRange(other.event.start, other.event.end)}) ` +
        `durante ${formatDuration(conflict.minutes)}. Revisa si puedes mover uno de los dos.`;
    } else {
      detailConflict.hidden = true;
      detailConflict.textContent = '';
    }

    if (!detailDialog.open) detailDialog.showModal();
  }

  function openEventDialog(): void {
    const weekStart = currentWeekStart();
    const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
    eventForm.reset();
    eventError.textContent = '';
    eventDay.replaceChildren();

    days.forEach((date, index) => {
      const option = document.createElement('option');
      option.value = String(index);
      option.textContent = `${DAY_NAMES[index]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
      eventDay.append(option);
    });

    const todayIndex = days.findIndex((date) => formatDateKey(date) === formatDateKey(new Date()));
    eventDay.value = String(todayIndex >= 0 ? todayIndex : 0);
    if (!eventDialog.open) eventDialog.showModal();
  }

  function icsDateTime(date: Date, time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(hours)}${pad(minutes)}00`;
  }

  function icsEscape(value: string): string {
    return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  }

  function icsFold(line: string): string {
    const encoder = new TextEncoder();
    if (encoder.encode(line).length <= 75) return line;
    let output = '';
    let bytes = 0;
    for (const character of line) {
      const size = encoder.encode(character).length;
      if (bytes + size > 75) {
        output += '\r\n ';
        bytes = 1;
      }
      output += character;
      bytes += size;
    }
    return output;
  }

  function downloadICS(instances: PlacedEvent[], fileName: string): void {
    const stamp = new Date();
    const dtstamp =
      `${stamp.getUTCFullYear()}${pad(stamp.getUTCMonth() + 1)}${pad(stamp.getUTCDate())}` +
      `T${pad(stamp.getUTCHours())}${pad(stamp.getUTCMinutes())}${pad(stamp.getUTCSeconds())}Z`;
    const lines: string[] = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kairo//Planificador de horario academico//ES',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE',
      'TZID:America/Caracas',
      'BEGIN:STANDARD',
      'DTSTART:19700101T000000',
      'TZOFFSETFROM:-0400',
      'TZOFFSETTO:-0400',
      'TZNAME:-04',
      'END:STANDARD',
      'END:VTIMEZONE',
    ];

    for (const instance of instances) {
      const { event } = instance;
      lines.push(
        'BEGIN:VEVENT',
        `UID:${event.id}-${instance.dateKey}@kairo.local`,
        `DTSTAMP:${dtstamp}`,
        `DTSTART;TZID=America/Caracas:${icsDateTime(instance.date, event.start)}`,
        `DTEND;TZID=America/Caracas:${icsDateTime(instance.date, event.end)}`,
        `SUMMARY:${icsEscape(event.title)}`,
        `LOCATION:${icsEscape(event.room)}`,
        `DESCRIPTION:${icsEscape(`${event.course} · ${event.teacher} · ${EVENT_KIND_LABEL[event.kind]}`)}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
      );
    }

    lines.push('END:VCALENDAR');
    const ics = lines.map(icsFold).join('\r\n') + '\r\n';
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportWeek(): void {
    if (allInstances.length === 0) {
      showToast('No hay eventos para exportar en esta semana.');
      return;
    }
    const weekKey = formatDateKey(currentWeekStart()).replaceAll('-', '');
    downloadICS(allInstances, `kairo-semana-${weekKey}.ics`);
    showToast('Archivo .ics generado. Ábrelo en tu calendario.');
  }

  function exportSelected(): void {
    if (!selected) return;
    downloadICS([selected], `kairo-${selected.event.id}.ics`);
    showToast('Evento exportado en formato .ics.');
  }

  function setupWeekNavigation(): void {
    document.querySelector<HTMLButtonElement>('[data-prev-week]')?.addEventListener('click', () => {
      weekOffset -= 1;
      render();
    });
    document.querySelector<HTMLButtonElement>('[data-next-week]')?.addEventListener('click', () => {
      weekOffset += 1;
      render();
    });
    dateLabel?.addEventListener('click', () => {
      weekOffset = 0;
      render();
    });
  }

  function setupSidebar(): void {
    const sidebar = byId<HTMLElement>('sidebar');
    const toggle = document.querySelector<HTMLButtonElement>('[data-toggle-sidebar]');
    const backdrop = document.querySelector<HTMLButtonElement>('[data-sidebar-backdrop]');

    function close(): void {
      sidebar.classList.remove('is-open');
      backdrop?.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    }

    toggle?.addEventListener('click', () => {
      const open = sidebar.classList.toggle('is-open');
      backdrop?.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });
    backdrop?.addEventListener('click', close);
    sidebar.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) close();
    });
  }

  function setupDialogs(): void {
    document.querySelectorAll<HTMLButtonElement>('[data-open-event]').forEach((button) => {
      button.addEventListener('click', openEventDialog);
    });

    document.querySelectorAll<HTMLButtonElement>('[data-close-dialog]').forEach((button) => {
      button.addEventListener('click', () => button.closest('dialog')?.close());
    });

    document.querySelectorAll<HTMLDialogElement>('dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
    });

    document.querySelector<HTMLButtonElement>('[data-export-ics]')?.addEventListener('click', exportWeek);
    document.querySelector<HTMLButtonElement>('[data-export-one]')?.addEventListener('click', exportSelected);
    conflictButton.addEventListener('click', () => {
      const first = currentConflicts[0];
      if (first) openDetail(first.first);
    });
  }

  function setupSearch(): void {
    search.addEventListener('input', () => {
      searchTerm = search.value.trim();
      render();
    });
  }

  function setupEventForm(): void {
    eventForm.addEventListener('submit', (submitEvent) => {
      submitEvent.preventDefault();
      eventError.textContent = '';
      const data = new FormData(eventForm);
      const title = String(data.get('title') ?? '').trim();
      const course = String(data.get('course') ?? '').trim();
      const start = String(data.get('start') ?? '');
      const end = String(data.get('end') ?? '');
      const room = String(data.get('room') ?? '').trim() || 'Sin lugar';
      const teacher = String(data.get('teacher') ?? '').trim() || 'Sin docente';
      const day = Number(data.get('day'));
      const kind = safeKind(String(data.get('kind') ?? 'class'));

      if (!title) {
        eventError.textContent = 'El título es obligatorio.';
        return;
      }
      if (!course) {
        eventError.textContent = 'La materia es obligatoria.';
        return;
      }
      if (!Number.isInteger(day) || day < 0 || day > 6) {
        eventError.textContent = 'Selecciona un día válido.';
        return;
      }
      if (toMinutes(end) <= toMinutes(start)) {
        eventError.textContent = 'La hora de fin debe ser mayor que la hora de inicio.';
        return;
      }

      const date = addDays(currentWeekStart(), day);
      const newEvent: ScheduleEvent = {
        id: `evento-${Date.now()}`,
        title,
        course,
        kind,
        day,
        date: formatDateKey(date),
        start,
        end,
        room,
        teacher,
        color: colorForKind(kind),
      };
      events = [...events, newEvent];
      eventDialog.close();
      render();
      showToast('Evento guardado. Ya aparece en tu semana.');
    });
  }

  setupWeekNavigation();
  setupSidebar();
  setupDialogs();
  setupSearch();
  setupEventForm();
  render();

  // Mantiene la semana base a la vista si el usuario abre la app en otra fecha.
  if (startOfWeek(new Date()).getTime() !== BASE_WEEK.getTime()) {
    weekOffset = Math.round((startOfWeek(new Date()).getTime() - BASE_WEEK.getTime()) / (7 * DAY_MS));
    render();
  }
}

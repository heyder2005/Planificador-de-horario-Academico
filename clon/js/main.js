/* ============================================================
   ARCHIVO:    clon/js/main.js
   FUNCIÓN:    Lógica única de la recreación: datos de demostración,
               renderizado de semana/mes/detalle, detección de choques,
               búsqueda, creación de eventos y exportación .ics.
   CONTIENE:   constante EVENTS, helpers de fechas y horas, renderWeek(),
               renderMonth(), renderDetail(), findConflicts(),
               updateConflictBox(), setupModal(), setupSearch(),
               setupSidebar(), downloadICS() e init().
   ASIGNACIÓN: Script compartido por las tres pantallas del Sprint 1 (H1.2).
               Lee body[data-page] y el parámetro ?event= para decidir qué
               renderizar; no requiere frameworks ni dependencias.
   EJECUTA:    Se carga con <script src> al final de cada HTML. Es una IIFE
               que llama a init() al terminar el DOM; init() conecta los
               eventos y ejecuta la vista correspondiente a data-page.
   ============================================================ */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const PAGE = document.body.dataset.page || "semana";
  const TODAY = new Date(2026, 10, 30); // lunes 30 de noviembre de 2026
  const BASE_WEEK = new Date(2026, 10, 30);
  const HOUR_START = 7;
  const HOUR_END = 21;
  const HOUR_HEIGHT = 56;
  const MONTHS = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ];
  const DOWS = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"];

  const COLORS = {
    indigo: { line: "#4f46e5", bg: "#eef2ff" },
    teal: { line: "#0d9488", bg: "#ccfbf1" },
    amber: { line: "#d97706", bg: "#fef3c7" },
    rose: { line: "#be123c", bg: "#ffe4e6" },
    violet: { line: "#6d28d9", bg: "#ede9fe" },
    slate: { line: "#475569", bg: "#e2e8f0" },
  };

  const TYPE_LABEL = {
    class: "Clase",
    exam: "Evaluación",
    delivery: "Entrega",
    study: "Estudio",
    holiday: "Feriado",
    personal: "Personal",
  };

  const TYPE_CLASS = {
    class: "",
    exam: "is-exam",
    delivery: "is-study",
    study: "is-study",
    holiday: "is-lab",
    personal: "is-personal",
  };

  /* ------------------------------------------------------------
     Datos de demostración: contexto venezolano, UNEFA, semestre 2026-II
     ------------------------------------------------------------ */

  /*Materias*/
  const EVENTS = [
    // Semana del 30 nov al 6 dic 2026
    {
      id: "calculo-lun",
      title: "Cálculo III",
      subject: "Cálculo III",
      section: "Sección 02",
      teacher: "Prof. Rafael Méndez",
      room: "Aula 204",
      day: 0,
      start: "07:00",
      end: "09:00",
      type: "class",
      color: "indigo",
      credits: 4,
      description:
        "Clase teórica de integrales impropias y criterios de convergencia. Traer la guía de ejercicios de la semana 12.",
    },
    {
      id: "bd-lun",
      title: "Bases de Datos",
      subject: "Bases de Datos",
      section: "Sección 01",
      teacher: "Prof. Luisa Contreras",
      room: "Laboratorio 3",
      day: 0,
      start: "10:00",
      end: "12:00",
      type: "class",
      color: "teal",
      credits: 3,
      description:
        "Modelo relacional y normalización. Práctica guiada con PostgreSQL en el laboratorio.",
    },
    {
      id: "ingles-lun",
      title: "Inglés Técnico",
      subject: "Inglés Técnico",
      section: "Sección 04",
      teacher: "Prof. Carla Rondón",
      room: "Aula 108",
      day: 0,
      start: "14:00",
      end: "16:00",
      type: "class",
      color: "violet",
      credits: 2,
      description:
        "Lectura de documentación técnica y vocabulario para presentaciones académicas.",
    },
    {
      id: "fisica-mar",
      title: "Física II",
      subject: "Física II",
      section: "Sección 03",
      teacher: "Prof. Jesús Rivas",
      room: "Laboratorio 2",
      day: 1,
      start: "08:00",
      end: "10:00",
      type: "class",
      color: "teal",
      credits: 4,
      description:
        "Electromagnetismo: ley de Gauss y potencial eléctrico. Práctica de laboratorio con osciloscopio.",
    },
    {
      id: "prog-mar",
      title: "Programación II",
      subject: "Programación II",
      section: "Sección 01",
      teacher: "Prof. María Salazar",
      room: "Laboratorio 4",
      day: 1,
      start: "11:00",
      end: "13:00",
      type: "class",
      color: "indigo",
      credits: 3,
      description:
        "Estructuras de datos y análisis de complejidad. Taller evaluado de listas enlazadas.",
    },
    {
      id: "tutoria-mar",
      title: "Tutoría de Cálculo",
      subject: "Cálculo III",
      section: "Apoyo académico",
      teacher: "Monitor: Luis Marcano",
      room: "Cubículo 12",
      day: 1,
      start: "15:00",
      end: "16:00",
      type: "study",
      color: "amber",
      credits: 0,
      description:
        "Sesión opcional de refuerzo para resolver dudas antes del parcial del jueves.",
    },
    {
      id: "calculo-mie",
      title: "Cálculo III",
      subject: "Cálculo III",
      section: "Sección 02",
      teacher: "Prof. Rafael Méndez",
      room: "Aula 204",
      day: 2,
      start: "07:00",
      end: "09:00",
      type: "class",
      color: "indigo",
      credits: 4,
      description: "Series de potencias y criterio de la razón. Ejercicios en clase.",
    },
    {
      id: "bd-mie",
      title: "Bases de Datos",
      subject: "Bases de Datos",
      section: "Sección 01",
      teacher: "Prof. Luisa Contreras",
      room: "Laboratorio 3",
      day: 2,
      start: "10:00",
      end: "12:00",
      type: "class",
      color: "teal",
      credits: 3,
      description:
        "Consultas SQL avanzadas y transacciones. Entrega del informe de laboratorio al final de la clase.",
    },
    {
      id: "lab-fisica-mie",
      title: "Laboratorio de Física",
      subject: "Física II",
      section: "Sección 03",
      teacher: "Prof. Jesús Rivas",
      room: "Laboratorio 2",
      day: 2,
      start: "14:00",
      end: "17:00",
      type: "class",
      color: "teal",
      credits: 1,
      description:
        "Práctica 6: circuitos RC. Informe grupal con datos tomados en el laboratorio.",
    },
    {
      id: "parcial-calculo",
      title: "Parcial de Cálculo III",
      subject: "Cálculo III",
      section: "Sección 02",
      teacher: "Prof. Rafael Méndez",
      room: "Aula 204",
      day: 3,
      date: "2026-12-03",
      start: "07:00",
      end: "09:00",
      type: "exam",
      color: "rose",
      credits: 4,
      description:
        "Tercer parcial del semestre. Incluye integrales impropias, sucesiones y series. Se permite calculadora científica y una hoja de fórmulas manuscrita.",
    },
    {
      id: "fisica-jue",
      title: "Física II",
      subject: "Física II",
      section: "Sección 03",
      teacher: "Prof. Jesús Rivas",
      room: "Laboratorio 2",
      day: 3,
      start: "08:00",
      end: "10:00",
      type: "class",
      color: "teal",
      credits: 4,
      description:
        "Clase de repaso antes del parcial. Se revisarán los ejercicios de la guía 5.",
    },
    {
      id: "prog-jue",
      title: "Programación II",
      subject: "Programación II",
      section: "Sección 01",
      teacher: "Prof. María Salazar",
      room: "Laboratorio 4",
      day: 3,
      start: "11:00",
      end: "13:00",
      type: "class",
      color: "indigo",
      credits: 3,
      description:
        "Taller de árboles binarios. Se evalúa la implementación y las pruebas unitarias.",
    },
    {
      id: "etica-jue",
      title: "Ética Profesional",
      subject: "Ética Profesional",
      section: "Sección 01",
      teacher: "Prof. Ana Guzmán",
      room: "Aula 210",
      day: 3,
      start: "16:00",
      end: "18:00",
      type: "class",
      color: "violet",
      credits: 2,
      description:
        "Responsabilidad profesional en proyectos de software. Discusión de casos venezolanos.",
    },
    {
      id: "calculo-vie",
      title: "Cálculo III",
      subject: "Cálculo III",
      section: "Sección 02",
      teacher: "Prof. Rafael Méndez",
      room: "Aula 204",
      day: 4,
      start: "07:00",
      end: "09:00",
      type: "class",
      color: "indigo",
      credits: 4,
      description: "Repaso y problemas de examen. Última clase antes del parcial.",
    },
    {
      id: "bd-vie",
      title: "Bases de Datos",
      subject: "Bases de Datos",
      section: "Sección 01",
      teacher: "Prof. Luisa Contreras",
      room: "Laboratorio 3",
      day: 4,
      start: "10:00",
      end: "12:00",
      type: "class",
      color: "teal",
      credits: 3,
      description:
        "Presentación de avances del proyecto final. Revisión de consultas y modelos entidad-relación.",
    },
    {
      id: "ingles-vie",
      title: "Inglés Técnico",
      subject: "Inglés Técnico",
      section: "Sección 04",
      teacher: "Prof. Carla Rondón",
      room: "Aula 108",
      day: 4,
      start: "14:00",
      end: "16:00",
      type: "class",
      color: "violet",
      credits: 2,
      description:
        "Presentaciones cortas sobre un tema de ingeniería. Evaluación de fluidez y vocabulario.",
    },
    {
      id: "estudio-sab",
      title: "Grupo de estudio · Cálculo",
      subject: "Cálculo III",
      section: "Grupo independiente",
      teacher: "Andrea, Luis y Carlos",
      room: "Biblioteca Central, piso 2",
      day: 5,
      start: "09:00",
      end: "11:00",
      type: "study",
      color: "amber",
      credits: 0,
      description:
        "Repaso grupal para el parcial. Llevar los ejercicios 1 al 20 de la guía de series.",
    },
    {
      id: "planificacion-dom",
      title: "Planificación semanal",
      subject: "Organización personal",
      section: "Bloque de enfoque",
      teacher: "Yo",
      room: "Casa",
      day: 6,
      start: "18:00",
      end: "19:00",
      type: "study",
      color: "violet",
      credits: 0,
      description:
        "Revisar entregas de la semana, actualizar Kairo y preparar el material del lunes.",
    },
    {
      id: "entrega-bd",
      title: "Entrega: Proyecto de Bases de Datos",
      subject: "Bases de Datos",
      section: "Sección 01",
      teacher: "Prof. Luisa Contreras",
      room: "Campus virtual UCV",
      day: 4,
      date: "2026-12-04",
      allDay: true,
      type: "delivery",
      color: "amber",
      credits: 3,
      description:
        "Entrega del modelo entidad-relación, script SQL y documentación del proyecto. Subir a la plataforma antes de las 11:59 p.m.",
    },

    // Eventos del mes / agenda
    {
      id: "parcial-bd",
      title: "Parcial de Bases de Datos",
      subject: "Bases de Datos",
      section: "Sección 01",
      teacher: "Prof. Luisa Contreras",
      room: "Laboratorio 3",
      date: "2026-12-02",
      start: "10:00",
      end: "12:00",
      type: "exam",
      color: "rose",
      credits: 3,
      description:
        "Parcial teórico-práctico: normalización, álgebra relacional y consultas SQL.",
    },
    {
      id: "parcial-fisica",
      title: "Parcial de Física II",
      subject: "Física II",
      section: "Sección 03",
      teacher: "Prof. Jesús Rivas",
      room: "Laboratorio 2",
      date: "2026-12-09",
      start: "08:00",
      end: "10:00",
      type: "exam",
      color: "rose",
      credits: 4,
      description:
        "Parcial de electromagnetismo. Incluye problemas de campo eléctrico, ley de Gauss y potencial.",
    },
    {
      id: "entrega-prog",
      title: "Entrega: Taller de árboles",
      subject: "Programación II",
      section: "Sección 01",
      teacher: "Prof. María Salazar",
      room: "Campus virtual UNEFA",
      date: "2026-12-11",
      allDay: true,
      type: "delivery",
      color: "amber",
      credits: 3,
      description:
        "Subir el repositorio con la implementación de árboles binarios y las pruebas unitarias.",
    },
    {
      id: "feria-proyectos",
      title: "Feria de proyectos de Ingeniería",
      subject: "Vida universitaria",
      section: "Facultad de Ingeniería",
      teacher: "Coordinación académica",
      room: "Hall de Ingeniería",
      date: "2026-12-14",
      start: "09:00",
      end: "13:00",
      type: "study",
      color: "teal",
      credits: 0,
      description:
        "Presentación de proyectos del semestre. Entrada libre para estudiantes de la facultad.",
    },
    {
      id: "fin-clases",
      title: "Fin de clases del semestre",
      subject: "UNEFA",
      section: "Semestre 2026-II",
      teacher: "",
      room: "Ciudad Universitaria",
      date: "2026-12-18",
      allDay: true,
      type: "holiday",
      color: "slate",
      credits: 0,
      description:
        "Último día de clases. Revisa con tus profesores las fechas de entrega de notas y reparaciones.",
    },
    {
      id: "inicio-examenes",
      title: "Inicio de exámenes finales",
      subject: "UNEFA",
      section: "Semestre 2026-II",
      teacher: "",
      room: "Ciudad Universitaria",
      date: "2026-12-21",
      allDay: true,
      type: "holiday",
      color: "slate",
      credits: 0,
      description:
        "Comienza el período de exámenes finales. Consulta el calendario oficial de tu escuela.",
    },
    {
      id: "nochebuena",
      title: "Nochebuena",
      subject: "Feriado en Venezuela",
      section: "Navidad",
      teacher: "",
      room: "Caracas",
      date: "2026-12-24",
      allDay: true,
      type: "holiday",
      color: "teal",
      credits: 0,
      description:
        "Feriado nacional. Aprovecha para descansar y compartir en familia.",
    },
    {
      id: "navidad",
      title: "Navidad",
      subject: "Feriado en Venezuela",
      section: "Navidad",
      teacher: "",
      room: "Caracas",
      date: "2026-12-25",
      allDay: true,
      type: "holiday",
      color: "teal",
      credits: 0,
      description: "Feriado nacional. No hay actividades académicas.",
    },
    {
      id: "fin-ano",
      title: "Fin de año",
      subject: "Feriado en Venezuela",
      section: "Año nuevo",
      teacher: "",
      room: "Caracas",
      date: "2026-12-31",
      allDay: true,
      type: "holiday",
      color: "teal",
      credits: 0,
      description: "Feriado nacional. Cierre del año 2026.",
    },
    {
      id: "ano-nuevo",
      title: "Año Nuevo",
      subject: "Feriado en Venezuela",
      section: "Año nuevo",
      teacher: "",
      room: "Caracas",
      date: "2027-01-01",
      allDay: true,
      type: "holiday",
      color: "teal",
      credits: 0,
      description: "Feriado nacional. Inicio del año 2027.",
    },
  ];

  let weekOffset = 0;
  let weekStart = new Date(BASE_WEEK);
  let currentMonth = new Date(2026, 11, 1);
  let miniMonth = new Date(2026, 11, 1);
  let searchTerm = "";
  let currentEvent = null;
  let toastTimer = null;

  /* ------------------------------------------------------------
     Utilidades
     ------------------------------------------------------------ */

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function dateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function parseDateKey(key) {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function mondayOf(date) {
    const copy = new Date(date);
    const offset = (copy.getDay() + 6) % 7;
    copy.setDate(copy.getDate() - offset);
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function toMinutes(time) {
    if (!time) return 0;
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  }

  function formatTimeRange(event) {
    if (event.allDay) return "Todo el día";
    return `${event.start} – ${event.end}`;
  }

  function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function formatDateLong(date) {
    return capitalize(
      new Intl.DateTimeFormat("es-VE", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date),
    );
  }

  function formatDateShort(date) {
    return capitalize(
      new Intl.DateTimeFormat("es-VE", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
        .format(date)
        .replace(/\./g, ""),
    );
  }

  function formatRange(start, end) {
    const fmt = new Intl.DateTimeFormat("es-VE", { day: "numeric", month: "short" });
    return `${fmt.format(start).replace(/\./g, "")} – ${fmt.format(end).replace(/\./g, "")} ${end.getFullYear()}`;
  }

  function monthLabel(date) {
    return capitalize(
      new Intl.DateTimeFormat("es-VE", { month: "long", year: "numeric" }).format(date),
    );
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function eventDate(event) {
    if (event.date) return parseDateKey(event.date);
    if (typeof event.day === "number") return addDays(BASE_WEEK, event.day);
    return null;
  }

  function eventDateKey(event) {
    const date = eventDate(event);
    return date ? dateKey(date) : "";
  }

  function eventMatches(event, term) {
    if (!term) return true;
    const haystack = [
      event.title,
      event.subject,
      event.section,
      event.teacher,
      event.room,
      event.description,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(term);
  }

  function typeLabel(event) {
    return TYPE_LABEL[event.type] || "Evento";
  }

  function typeClass(event) {
    return TYPE_CLASS[event.type] || "";
  }

  function colorVars(event) {
    const palette = COLORS[event.color] || COLORS.indigo;
    return `--event-color:${palette.line};--event-bg:${palette.bg};`;
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    const text = $("[data-toast-text]", toast);
    if (text) text.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
  }

  function goToEvent(id) {
    window.location.href = `./detalle.html?event=${encodeURIComponent(id)}`;
  }

  /* ------------------------------------------------------------
     Calendario pequeño de la barra lateral
     ------------------------------------------------------------ */

  function renderMiniCalendar() {
    const grid = $("#miniGrid");
    if (!grid) return;

    const title = $("#mini-title");
    if (title) {
      const textNode = [...title.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim(),
      );
      if (textNode) textNode.nodeValue = `${monthLabel(miniMonth)} `;
    }

    const start = new Date(miniMonth.getFullYear(), miniMonth.getMonth(), 1);
    const offset = (start.getDay() + 6) % 7;
    const gridStart = addDays(start, -offset);
    const todayKey = dateKey(TODAY);

    const cells = ["L", "M", "X", "J", "V", "S", "D"]
      .map((day) => `<span class="mini-dow" aria-hidden="true">${day}</span>`)
      .join("");

    const days = Array.from({ length: 42 }, (_, index) => {
      const date = addDays(gridStart, index);
      const key = dateKey(date);
      const isMuted = date.getMonth() !== miniMonth.getMonth();
      const hasEvent = EVENTS.some((event) => eventDateKey(event) === key);
      const classes = [
        "mini-day",
        isMuted ? "is-muted" : "",
        key === todayKey ? "is-today" : "",
        hasEvent ? "has-event" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `<button class="${classes}" type="button" data-date="${key}" aria-label="${escapeHTML(formatDateLong(date))}">${date.getDate()}</button>`;
    }).join("");

    grid.innerHTML = cells + days;
    grid.setAttribute(
      "aria-label",
      `Calendario de ${monthLabel(miniMonth)}`,
    );

    $$("[data-date]", grid).forEach((button) => {
      button.addEventListener("click", () => {
        const date = parseDateKey(button.dataset.date);
        if (PAGE === "mes") {
          currentMonth = new Date(date.getFullYear(), date.getMonth(), 1);
          miniMonth = new Date(currentMonth);
          renderMonth();
        } else if (PAGE === "semana") {
          weekStart = mondayOf(date);
          weekOffset = Math.round((weekStart - BASE_WEEK) / 86400000 / 7);
          renderWeek();
        } else {
          window.location.href = "./listado.html";
        }
      });
    });
  }

  function setupMiniNav() {
    $$("[data-mini-prev]").forEach((button) => {
      button.addEventListener("click", () => {
        miniMonth = new Date(miniMonth.getFullYear(), miniMonth.getMonth() - 1, 1);
        renderMiniCalendar();
      });
    });
    $$("[data-mini-next]").forEach((button) => {
      button.addEventListener("click", () => {
        miniMonth = new Date(miniMonth.getFullYear(), miniMonth.getMonth() + 1, 1);
        renderMiniCalendar();
      });
    });
  }

  /* ------------------------------------------------------------
     Vista de semana
     ------------------------------------------------------------ */

  function eventsForWeek() {
    return EVENTS.filter((event) => {
      if (!eventMatches(event, searchTerm)) return false;
      if (event.date) {
        const date = parseDateKey(event.date);
        return date >= weekStart && date <= addDays(weekStart, 6);
      }
      return typeof event.day === "number";
    });
  }

  function assignLanes(events) {
    const sorted = [...events].sort(
      (a, b) => toMinutes(a.start) - toMinutes(b.start) || toMinutes(b.end) - toMinutes(a.end),
    );
    const groups = [];
    let group = [];
    let groupEnd = -1;

    for (const event of sorted) {
      const start = toMinutes(event.start);
      if (group.length && start >= groupEnd) {
        groups.push(group);
        group = [];
        groupEnd = -1;
      }
      group.push(event);
      groupEnd = Math.max(groupEnd, toMinutes(event.end));
    }
    if (group.length) groups.push(group);

    for (const currentGroup of groups) {
      const laneEnds = [];
      for (const event of currentGroup) {
        const start = toMinutes(event.start);
        let lane = laneEnds.findIndex((end) => end <= start);
        if (lane === -1) {
          lane = laneEnds.length;
          laneEnds.push(toMinutes(event.end));
        } else {
          laneEnds[lane] = toMinutes(event.end);
        }
        event._lane = lane;
      }
      for (const event of currentGroup) {
        event._lanes = laneEnds.length;
      }
    }

    return sorted;
  }

  function renderWeek() {
    if (PAGE !== "semana") return;

    const weekEnd = addDays(weekStart, 6);
    const todayKey = dateKey(TODAY);
    const events = eventsForWeek();

    const dateLabel = $(".date-label");
    if (dateLabel) {
      dateLabel.childNodes[0].nodeValue = `${formatRange(weekStart, weekEnd)} `;
    }

    const head = $("#weekHead");
    if (head) {
      head.innerHTML = `<div class="corner" aria-hidden="true"></div>${DOWS.map((dow, index) => {
        const date = addDays(weekStart, index);
        const key = dateKey(date);
        const classes = [
          "day-head",
          key === todayKey ? "is-today" : "",
          index >= 5 ? "is-weekend" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `<div class="${classes}">
          <span class="dow">${dow}</span>
          <span class="num">${date.getDate()}</span>
        </div>`;
      }).join("")}`;
    }

    const allDayRow = $("#alldayRow");
    if (allDayRow) {
      const allDayEvents = events.filter((event) => event.allDay);
      allDayRow.innerHTML = `<div class="allday-label">Todo el día</div>${Array.from({ length: 7 }, (_, index) => {
        const date = addDays(weekStart, index);
        const key = dateKey(date);
        const chips = allDayEvents
          .filter((event) => eventDateKey(event) === key)
          .map(
            (event) =>
              `<button class="allday-chip" type="button" data-event-id="${event.id}" style="${colorVars(event)}">
                ${escapeHTML(event.title)}
              </button>`,
          )
          .join("");
        return `<div class="allday-cell">${chips}</div>`;
      }).join("")}`;
    }

    const canvas = $("#weekCanvas");
    if (canvas) {
      const timeAxis = Array.from({ length: HOUR_END - HOUR_START }, (_, index) => {
        const hour = HOUR_START + index;
        return `<div class="time-slot">${pad(hour)}:00</div>`;
      }).join("");

      const columns = Array.from({ length: 7 }, (_, index) => {
        const date = addDays(weekStart, index);
        const key = dateKey(date);
        const dayEvents = events.filter(
          (event) => !event.allDay && eventDateKey(event) === key,
        );
        const positioned = assignLanes(dayEvents);
        const blocks = positioned.map((event) => {
          const start = toMinutes(event.start);
          const end = toMinutes(event.end);
          const top = ((start - HOUR_START * 60) / 60) * HOUR_HEIGHT;
          const height = Math.max(28, ((end - start) / 60) * HOUR_HEIGHT - 3);
          const lanes = event._lanes || 1;
          const lane = event._lane || 0;
          const width = `calc((100% - 8px) / ${lanes} - 4px)`;
          const left = `calc(4px + ${lane} * ((100% - 8px) / ${lanes}))`;
          const compact = height < 44 ? " is-compact" : "";
          const conflict =
            event.id === "parcial-calculo" || event.id === "fisica-jue"
              ? " is-conflict"
              : "";
          return `<button class="event${compact}${conflict} ${typeClass(event)}" type="button"
            data-event-id="${event.id}"
            style="${colorVars(event)}top:${top}px;height:${height}px;left:${left};width:${width};right:auto"
            aria-label="${escapeHTML(event.title)}, ${formatTimeRange(event)}, ${escapeHTML(event.room)}">
            <span class="event-title">${escapeHTML(event.title)}</span>
            <span class="event-time">${formatTimeRange(event)}</span>
            ${height > 58 ? `<span class="event-place">${escapeHTML(event.room)}</span>` : ""}
          </button>`;
        }).join("");

        return `<div class="day-col${key === todayKey ? " is-today" : ""}${index >= 5 ? " is-weekend" : ""}" data-day="${index}">${blocks}</div>`;
      }).join("");

      canvas.innerHTML = `<div class="time-axis" aria-hidden="true">${timeAxis}</div>${columns}`;
    }

    const mobile = $("#mobileAgenda");
    if (mobile) {
      mobile.innerHTML = Array.from({ length: 7 }, (_, index) => {
        const date = addDays(weekStart, index);
        const key = dateKey(date);
        const dayEvents = events
          .filter((event) => eventDateKey(event) === key)
          .sort((a, b) => toMinutes(a.start || "00:00") - toMinutes(b.start || "00:00"));
        const items = dayEvents.length
          ? dayEvents
            .map(
              (event) => `<button class="agenda-event" type="button" data-event-id="${event.id}" style="${colorVars(event)}">
                  <time datetime="${key}T${event.start || "00:00"}">${event.allDay ? "Todo el día" : event.start}</time>
                  <span class="bar" aria-hidden="true"></span>
                  <span>
                    <strong>${escapeHTML(event.title)}</strong>
                    <small>${event.allDay ? "Entrega" : `${event.end} · ${escapeHTML(event.room)}`}</small>
                  </span>
                </button>`,
            )
            .join("")
          : `<p class="agenda-empty">Sin eventos. Buen momento para adelantar materia.</p>`;
        return `<div class="agenda-day">
          <div class="agenda-day-head">
            <strong>${escapeHTML(formatDateShort(date))}</strong>
            <span>${index >= 5 ? "Fin de semana" : "Semana"}</span>
          </div>
          <div class="agenda-list">${items}</div>
        </div>`;
      }).join("");
    }

    $$("[data-event-id]").forEach((button) => {
      button.addEventListener("click", () => goToEvent(button.dataset.eventId));
    });

    const status = $("#searchStatus");
    if (status) {
      status.textContent = searchTerm
        ? `${events.length} eventos encontrados para “${searchTerm}”.`
        : "";
    }
  }

  function setupWeekNav() {
    const prev = $("[data-week-prev]");
    const next = $("[data-week-next]");
    if (prev) {
      prev.addEventListener("click", () => {
        weekOffset -= 1;
        weekStart = addDays(BASE_WEEK, weekOffset * 7);
        renderWeek();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        weekOffset += 1;
        weekStart = addDays(BASE_WEEK, weekOffset * 7);
        renderWeek();
      });
    }
  }

  /* ------------------------------------------------------------
     Vista de mes
     ------------------------------------------------------------ */

  function monthEventsForDate(date) {
    const key = dateKey(date);
    return EVENTS.filter(
      (event) => event.date && eventDateKey(event) === key && eventMatches(event, searchTerm),
    ).sort((a, b) => {
      if (a.allDay && !b.allDay) return -1;
      if (!a.allDay && b.allDay) return 1;
      return toMinutes(a.start || "00:00") - toMinutes(b.start || "00:00");
    });
  }

  function monthEvents() {
    return EVENTS.filter((event) => {
      if (!event.date) return false;
      const date = parseDateKey(event.date);
      return (
        date.getFullYear() === currentMonth.getFullYear() &&
        date.getMonth() === currentMonth.getMonth() &&
        eventMatches(event, searchTerm)
      );
    }).sort(
      (a, b) =>
        parseDateKey(a.date) - parseDateKey(b.date) ||
        toMinutes(a.start || "00:00") - toMinutes(b.start || "00:00"),
    );
  }

  function renderMonth() {
    if (PAGE !== "mes") return;

    const label = monthLabel(currentMonth);
    const labelButton = $("#monthLabel");
    if (labelButton) labelButton.textContent = label;

    const start = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    const offset = (start.getDay() + 6) % 7;
    const gridStart = addDays(start, -offset);
    const todayKey = dateKey(TODAY);

    const grid = $("#monthGrid");
    if (grid) {
      grid.innerHTML = Array.from({ length: 42 }, (_, index) => {
        const date = addDays(gridStart, index);
        const key = dateKey(date);
        const isMuted = date.getMonth() !== currentMonth.getMonth();
        const events = monthEventsForDate(date);
        const chips = events.slice(0, 3).map(
          (event) => `<button class="month-chip" type="button" data-event-id="${event.id}" style="${colorVars(event)}" title="${escapeHTML(event.title)}">
            ${escapeHTML(event.title)}
          </button>`,
        );
        if (events.length > 3) {
          chips.push(
            `<button class="month-more" type="button" data-more-date="${key}">+${events.length - 3} más</button>`,
          );
        }
        return `<div class="month-cell${isMuted ? " is-muted" : ""}${key === todayKey ? " is-today" : ""}">
          <button class="month-date" type="button" data-date="${key}" aria-label="${escapeHTML(formatDateLong(date))}">${date.getDate()}</button>
          <div class="month-events">${chips.join("")}</div>
        </div>`;
      }).join("");
    }

    const list = $("#monthList");
    if (list) {
      const events = monthEvents();
      if (!events.length) {
        list.innerHTML = `<div class="month-list-day"><p class="agenda-empty">No hay eventos que coincidan con la búsqueda.</p></div>`;
      } else {
        const grouped = new Map();
        for (const event of events) {
          if (!grouped.has(event.date)) grouped.set(event.date, []);
          grouped.get(event.date).push(event);
        }
        list.innerHTML = [...grouped.entries()]
          .map(([key, dayEvents]) => {
            const date = parseDateKey(key);
            return `<div class="month-list-day">
              <h3>${escapeHTML(formatDateLong(date))}</h3>
              <div class="month-list-events">
                ${dayEvents
                .map(
                  (event) => `<button class="month-list-event" type="button" data-event-id="${event.id}" style="${colorVars(event)}">
                      <span class="dot" aria-hidden="true"></span>
                      <span>${escapeHTML(event.title)}</span>
                      <small>${event.allDay ? "Todo el día" : event.start}</small>
                    </button>`,
                )
                .join("")}
              </div>
            </div>`;
          })
          .join("");
      }
    }

    const agenda = $("#monthAgenda");
    if (agenda) {
      const events = monthEvents();
      agenda.innerHTML = events.length
        ? events
          .map(
            (event) => `<button class="agenda-event" type="button" data-event-id="${event.id}" style="${colorVars(event)}">
                <time datetime="${event.date}T${event.start || "00:00"}">${event.allDay ? "Todo el día" : event.start}</time>
                <span class="bar" aria-hidden="true"></span>
                <span>
                  <strong>${escapeHTML(event.title)}</strong>
                  <small>${escapeHTML(formatDateShort(parseDateKey(event.date)))} · ${escapeHTML(event.room)}</small>
                </span>
              </button>`,
          )
          .join("")
        : `<p class="agenda-empty">No hay eventos este mes.</p>`;
    }

    $$("[data-event-id]").forEach((button) => {
      button.addEventListener("click", () => goToEvent(button.dataset.eventId));
    });

    $$("[data-more-date]").forEach((button) => {
      button.addEventListener("click", () => {
        const date = parseDateKey(button.dataset.moreDate);
        const count = monthEventsForDate(date).length;
        showToast(`${count} eventos el ${formatDateLong(date)}. Abre la agenda para verlos todos.`);
      });
    });

    $$("[data-date]", grid || document).forEach((button) => {
      button.addEventListener("click", () => {
        const date = parseDateKey(button.dataset.date);
        if (date.getMonth() !== currentMonth.getMonth()) {
          currentMonth = new Date(date.getFullYear(), date.getMonth(), 1);
          renderMonth();
        }
      });
    });

    const status = $("#searchStatus");
    if (status) {
      status.textContent = searchTerm
        ? `${monthEvents().length} eventos encontrados para “${searchTerm}”.`
        : "";
    }

    renderMiniCalendar();
  }

  function setupMonthNav() {
    const prev = $("[data-month-prev]");
    const next = $("[data-month-next]");
    if (prev) {
      prev.addEventListener("click", () => {
        currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
        miniMonth = new Date(currentMonth);
        renderMonth();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
        miniMonth = new Date(currentMonth);
        renderMonth();
      });
    }
  }

  /* ------------------------------------------------------------
     Detalle del evento
     ------------------------------------------------------------ */

  function overlapMinutes(a, b) {
    if (!a || !b || a.allDay || b.allDay) return 0;
    const start = Math.max(toMinutes(a.start), toMinutes(b.start));
    const end = Math.min(toMinutes(a.end), toMinutes(b.end));
    return Math.max(0, end - start);
  }

  function findConflicts(event) {
    return EVENTS.filter(
      (other) =>
        other.id !== event.id &&
        eventDateKey(other) === eventDateKey(event) &&
        overlapMinutes(event, other) > 0,
    );
  }

  function renderDetail() {
    if (PAGE !== "detalle") return;

    const params = new URLSearchParams(window.location.search);
    const selected = params.get("event") || "parcial-calculo";
    currentEvent = EVENTS.find((event) => event.id === selected) || EVENTS[0];

    const date = eventDate(currentEvent);
    const badge = $("#eventBadge");
    if (badge) {
      const icon = badge.querySelector("svg");
      badge.innerHTML = `${icon ? icon.outerHTML : ""}${escapeHTML(typeLabel(currentEvent))}`;
    }

    const fields = {
      eventTitle: currentEvent.title,
      eventSub: `${currentEvent.subject} · ${currentEvent.section}`,
      metaDate: formatDateLong(date),
      metaTime: currentEvent.allDay ? "Todo el día · GMT-4" : `${currentEvent.start} – ${currentEvent.end} · GMT-4`,
      metaRoom: `${currentEvent.room}${currentEvent.room && !currentEvent.room.includes("Caracas") ? " · Caracas" : ""}`,
      metaTeacher: currentEvent.teacher || "Por confirmar",
      eventDescription: currentEvent.description,
    };

    Object.entries(fields).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value || "";
    });

    const form = $("#detailForm");
    if (form) {
      form.elements.title.value = currentEvent.title;
      form.elements.subject.value = currentEvent.subject;
      form.elements.date.value = dateKey(date);
      form.elements.start.value = currentEvent.start || "09:00";
      form.elements.end.value = currentEvent.end || "11:00";
      form.elements.room.value = currentEvent.room || "";
      form.elements.teacher.value = currentEvent.teacher || "";
      form.elements.type.value = currentEvent.type || "class";
      form.elements.notes.value = currentEvent.description || "";
      form.elements.color.value = currentEvent.color || "indigo";
    }

    $$(".color-dot").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.color === currentEvent.color));
    });

    updateConflictBox();
  }

  function updateConflictBox() {
    const box = $("#conflictBox");
    if (!box || !currentEvent) return;
    const title = $("#conflictTitle");
    const text = $("#conflictText");
    const conflicts = findConflicts(currentEvent);

    if (conflicts.length) {
      box.classList.remove("is-ok");
      const first = conflicts[0];
      const minutes = overlapMinutes(currentEvent, first);
      const hours = Math.floor(minutes / 60);
      const remaining = minutes % 60;
      const duration = [
        hours ? `${hours} hora${hours === 1 ? "" : "s"}` : "",
        remaining ? `${remaining} minutos` : "",
      ]
        .filter(Boolean)
        .join(" y ");
      if (title) title.textContent = conflicts.length === 1 ? "Choque detectado" : `${conflicts.length} choques detectados`;
      if (text) {
        text.innerHTML = `Este evento se cruza con <strong>${escapeHTML(first.title)}</strong> (${escapeHTML(formatTimeRange(first))}, ${escapeHTML(first.room)}) durante ${duration}. Cambia uno de los dos horarios antes de inscribirte.`;
      }
    } else {
      box.classList.add("is-ok");
      if (title) title.textContent = "Sin choques";
      if (text) {
        text.textContent =
          "Este evento no se cruza con otra clase o evaluación de tu horario. Puedes inscribirlo sin problema.";
      }
    }
  }

  function setupDetail() {
    if (PAGE !== "detalle") return;

    const form = $("#detailForm");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!currentEvent) return;
        const data = new FormData(form);
        const start = String(data.get("start") || "09:00");
        const end = String(data.get("end") || "11:00");
        if (toMinutes(end) <= toMinutes(start)) {
          showToast("La hora de fin debe ser posterior a la de inicio.");
          return;
        }
        currentEvent.title = String(data.get("title") || "").trim();
        currentEvent.subject = String(data.get("subject") || "").trim();
        currentEvent.date = String(data.get("date") || currentEvent.date);
        currentEvent.start = start;
        currentEvent.end = end;
        currentEvent.room = String(data.get("room") || "").trim();
        currentEvent.teacher = String(data.get("teacher") || "").trim();
        currentEvent.type = String(data.get("type") || "class");
        currentEvent.description = String(data.get("notes") || "").trim();
        currentEvent.color = String(data.get("color") || currentEvent.color);
        delete currentEvent.allDay;
        renderDetail();
        showToast("Cambios guardados en esta demo.");
      });
    }

    const edit = $("#editEvent");
    if (edit) {
      edit.addEventListener("click", () => {
        const input = $("#editTitleInput");
        if (input) {
          input.scrollIntoView({ behavior: "smooth", block: "center" });
          window.setTimeout(() => input.focus(), 250);
        }
      });
    }

    $$(".color-dot").forEach((button) => {
      button.addEventListener("click", () => {
        $$(".color-dot").forEach((other) => other.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", "true");
        const input = $("#editColor");
        if (input) input.value = button.dataset.color;
      });
    });

    const remove = $("#deleteEvent");
    if (remove) {
      remove.addEventListener("click", () => {
        if (!currentEvent) return;
        const index = EVENTS.findIndex((event) => event.id === currentEvent.id);
        if (index >= 0) EVENTS.splice(index, 1);
        showToast("Evento eliminado de la demo.");
        window.setTimeout(() => {
          window.location.href = "./index.html";
        }, 900);
      });
    }
  }

  /* ------------------------------------------------------------
     Crear evento
     ------------------------------------------------------------ */

  function setupModal() {
    const modal = $("[data-modal]");
    const form = $("#eventForm");
    if (!modal || !form) return;

    const open = () => {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      const first = $("#newTitle");
      if (first) window.setTimeout(() => first.focus(), 60);
    };

    const close = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    };

    $$("[data-open-modal]").forEach((button) => button.addEventListener("click", open));
    $$("[data-close-modal]").forEach((button) => button.addEventListener("click", close));
    modal.addEventListener("click", (event) => {
      if (event.target === modal) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) close();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const date = String(data.get("date") || "");
      const start = String(data.get("start") || "09:00");
      const end = String(data.get("end") || "11:00");
      if (toMinutes(end) <= toMinutes(start)) {
        showToast("La hora de fin debe ser posterior a la de inicio.");
        return;
      }

      const parsed = parseDateKey(date);
      const diffWeeks = Math.round((mondayOf(parsed) - BASE_WEEK) / 86400000 / 7);
      const newEvent = {
        id: `demo-${Date.now()}`,
        title: String(data.get("title") || "Nuevo evento").trim(),
        subject: String(data.get("subject") || "Sin materia").trim(),
        section: "Evento personal",
        teacher: "Por confirmar",
        room: String(data.get("room") || "Sin lugar").trim(),
        date,
        start,
        end,
        type: String(data.get("type") || "class"),
        color: String(data.get("type")) === "exam" ? "rose" : String(data.get("type")) === "delivery" ? "amber" : "indigo",
        credits: 0,
        description: String(data.get("notes") || "").trim(),
      };

      if (diffWeeks === 0) {
        newEvent.day = (parsed.getDay() + 6) % 7;
      }

      EVENTS.push(newEvent);
      form.reset();
      $("#newDate").value = "2026-12-03";
      $("#newStart").value = "09:00";
      $("#newEnd").value = "11:00";
      close();

      if (PAGE === "semana") renderWeek();
      if (PAGE === "mes") renderMonth();
      if (PAGE === "detalle") renderDetail();
      renderMiniCalendar();
      showToast("Evento guardado. Ya aparece en tu calendario.");
    });
  }

  /* ------------------------------------------------------------
     Buscador
     ------------------------------------------------------------ */

  function setupSearch() {
    const input = $("#search");
    if (!input || PAGE === "detalle") return;
    input.addEventListener("input", () => {
      searchTerm = input.value.trim().toLowerCase();
      if (PAGE === "semana") renderWeek();
      if (PAGE === "mes") renderMonth();
    });
  }

  /* ------------------------------------------------------------
     Exportar .ics
     ------------------------------------------------------------ */

  function icsDate(date, time) {
    return `${date.replaceAll("-", "")}T${(time || "00:00").replace(":", "")}00`;
  }

  function icsEscape(value) {
    return String(value ?? "")
      .replaceAll("\\", "\\\\")
      .replaceAll("\n", "\\n")
      .replaceAll(",", "\\,")
      .replaceAll(";", "\\;");
  }

  function icsFold(line) {
    const encoder = new TextEncoder();
    if (encoder.encode(line).length <= 75) return line;
    const parts = [];
    let current = "";
    let bytes = 0;
    for (const char of line) {
      const size = encoder.encode(char).length;
      if (bytes + size > 75) {
        parts.push(current);
        current = ` ${char}`;
        bytes = 1 + size;
      } else {
        current += char;
        bytes += size;
      }
    }
    if (current) parts.push(current);
    return parts.join("\r\n");
  }

  function downloadICS(events, filename = "kairo-horario.ics") {
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Kairo//Planificador Academico//ES",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Kairo - Horario académico",
      "X-WR-TIMEZONE:America/Caracas",
      "BEGIN:VTIMEZONE",
      "TZID:America/Caracas",
      "X-LIC-LOCATION:America/Caracas",
      "BEGIN:STANDARD",
      "TZOFFSETFROM:-0400",
      "TZOFFSETTO:-0400",
      "TZNAME:-04",
      "DTSTART:19700101T000000",
      "END:STANDARD",
      "END:VTIMEZONE",
    ];

    for (const event of events) {
      const date = eventDate(event);
      if (!date) continue;
      const key = dateKey(date);
      lines.push("BEGIN:VEVENT");
      lines.push(`UID:${event.id}@kairo.local`);
      lines.push(`DTSTAMP:${stamp}`);
      if (event.allDay) {
        lines.push(`DTSTART;VALUE=DATE:${key.replaceAll("-", "")}`);
        lines.push(`DTEND;VALUE=DATE:${dateKey(addDays(date, 1)).replaceAll("-", "")}`);
      } else {
        lines.push(`DTSTART;TZID=America/Caracas:${icsDate(key, event.start)}`);
        lines.push(`DTEND;TZID=America/Caracas:${icsDate(key, event.end)}`);
      }
      lines.push(`SUMMARY:${icsEscape(event.title)}`);
      lines.push(`LOCATION:${icsEscape(event.room)}`);
      lines.push(
        `DESCRIPTION:${icsEscape(
          [event.subject, event.section, event.teacher, event.description].filter(Boolean).join(" · "),
        )}`,
      );
      lines.push("STATUS:CONFIRMED");
      lines.push("END:VEVENT");
    }

    lines.push("END:VCALENDAR");
    const body = lines.map(icsFold).join("\r\n");
    const blob = new Blob([body], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("Archivo .ics descargado. Ábrelo en tu calendario favorito.");
  }

  function setupICS() {
    $$("[data-export-ics]").forEach((button) => {
      button.addEventListener("click", () => {
        if (PAGE === "detalle" && currentEvent) {
          downloadICS([currentEvent], `kairo-${currentEvent.id}.ics`);
          return;
        }
        if (PAGE === "semana") {
          downloadICS(eventsForWeek(), "kairo-semana.ics");
          return;
        }
        downloadICS(monthEvents(), "kairo-mes.ics");
      });
    });
  }

  /* ------------------------------------------------------------
     Barra lateral móvil
     ------------------------------------------------------------ */

  function setupSidebar() {
    const button = $("[data-toggle-sidebar]");
    const sidebar = $("#sidebar");
    const backdrop = $("[data-sidebar-backdrop]");
    if (!button || !sidebar) return;

    const close = () => {
      sidebar.classList.remove("is-open");
      if (backdrop) backdrop.classList.remove("is-open");
      button.setAttribute("aria-expanded", "false");
    };

    button.addEventListener("click", () => {
      const open = !sidebar.classList.contains("is-open");
      sidebar.classList.toggle("is-open", open);
      if (backdrop) backdrop.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    });

    if (backdrop) backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  /* ------------------------------------------------------------
     Arranque
     ------------------------------------------------------------ */

  function init() {
    setupSidebar();
    setupMiniNav();
    renderMiniCalendar();
    setupModal();
    setupSearch();
    setupICS();

    if (PAGE === "semana") {
      weekStart = addDays(BASE_WEEK, weekOffset * 7);
      renderWeek();
      setupWeekNav();
    }

    if (PAGE === "mes") {
      renderMonth();
      setupMonthNav();
    }

    if (PAGE === "detalle") {
      renderDetail();
      setupDetail();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// ============================================================
// ARCHIVO:    src/schedules/schedule.model.ts
// FUNCIÓN:    modelo de la funcionalidad "horarios": tipos y catálogos compartidos.
// CONTIENE:   ScheduleEvent, Course, EventKind, EventColor, etiquetas y colores.
// ASIGNACIÓN: Sprint 2 · contrato entre la vista, la futura API y la base de datos.
// EJECUTA:    no ejecuta acciones; solo define tipos y constantes que otros archivos importan.
// DÓNDE CAMBIAR: agrega aquí un campo nuevo (por ejemplo `section`) para que TypeScript
//                avise en la vista, la API y las pruebas. Los datos demo van en schedule.demo.ts.
// REGLA:      un choque existe si inicioA < finB && inicioB < finA en el mismo día.
// ============================================================

export type EventKind = 'class' | 'exam' | 'delivery' | 'study';

export type EventColor = 'indigo' | 'teal' | 'amber' | 'rose' | 'violet' | 'slate';

/** Un evento del horario. Las clases se repiten por día; los exámenes usan una fecha exacta. */
export type ScheduleEvent = {
  id: string;
  title: string;
  course: string;
  kind: EventKind;
  /** Lunes = 0, domingo = 6. */
  day: number;
  /** Hora local de Venezuela, formato HH:MM. */
  start: string;
  end: string;
  room: string;
  teacher: string;
  color: EventColor;
  /** Fecha ISO (YYYY-MM-DD) solo para eventos de una sola vez. */
  date?: string;
};

export type Course = {
  name: string;
  credits: number;
  color: EventColor;
};

export type EventKindLabel = Record<EventKind, string>;

export const EVENT_KIND_LABEL: EventKindLabel = {
  class: 'Clase',
  exam: 'Evaluación',
  delivery: 'Entrega',
  study: 'Estudio',
};

export const EVENT_COLOR: Record<EventColor, { line: string; soft: string }> = {
  indigo: { line: '#4f46e5', soft: '#eef2ff' },
  teal: { line: '#0d9488', soft: '#ccfbf1' },
  amber: { line: '#b45309', soft: '#fef3c7' },
  rose: { line: '#be123c', soft: '#ffe4e6' },
  violet: { line: '#6d28d9', soft: '#ede9fe' },
  slate: { line: '#475569', soft: '#e2e8f0' },
};

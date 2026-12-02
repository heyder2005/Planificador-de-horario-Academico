// ============================================================
// ARCHIVO:    src/schedules/schedule.demo.ts
// FUNCIÓN:    datos ficticios para probar la pantalla semanal sin base de datos.
// CONTIENE:   BASE_WEEK (lunes 30 nov 2026), COURSES y DEMO_EVENTS con clases,
//             evaluaciones y entregas de la UNEFA.
// ASIGNACIÓN: Sprint 2 · contenido temporal; no es información real de ningún estudiante.
// EJECUTA:    exporta constantes que schedule.view.ts recorre para pintar la semana.
// DÓNDE CAMBIAR: agrega o edita eventos aquí mientras no exista la API. Cuando la API
//                esté lista, la vista cargará datos de schedule.api.ts y este archivo
//                quedará solo para pruebas o demostraciones.
// ============================================================

import type { Course, ScheduleEvent } from './schedule.model.ts';

/** Semana base del prototipo: lunes 30 de noviembre de 2026. */
export const BASE_WEEK = new Date(2026, 10, 30);

/** Materias de la demo. Los créditos suman 15, como en el resumen de la pantalla. */
export const COURSES: Course[] = [
  { name: 'Cálculo III', credits: 4, color: 'indigo' },
  { name: 'Bases de Datos', credits: 3, color: 'teal' },
  { name: 'Física II', credits: 4, color: 'rose' },
  { name: 'Programación II', credits: 3, color: 'violet' },
  { name: 'Inglés Técnico', credits: 1, color: 'amber' },
];

/**
 * Eventos de la semana.
 * - Las clases no llevan `date`: se repiten cada semana en el día indicado.
 * - Los exámenes y las entregas llevan `date`: aparecen solo esa fecha.
 * - El choque del jueves 3 se produce entre el parcial de Cálculo III y el de Física II.
 */
export const DEMO_EVENTS: ScheduleEvent[] = [
  // Clases recurrentes
  {
    id: 'calculo-lunes',
    title: 'Cálculo III',
    course: 'Cálculo III',
    kind: 'class',
    day: 0,
    start: '07:00',
    end: '09:00',
    room: 'Aula 302',
    teacher: 'Prof. Rivas',
    color: 'indigo',
  },
  {
    id: 'calculo-miercoles',
    title: 'Cálculo III',
    course: 'Cálculo III',
    kind: 'class',
    day: 2,
    start: '07:00',
    end: '09:00',
    room: 'Aula 302',
    teacher: 'Prof. Rivas',
    color: 'indigo',
  },
  {
    id: 'bases-martes',
    title: 'Bases de Datos',
    course: 'Bases de Datos',
    kind: 'class',
    day: 1,
    start: '07:00',
    end: '09:00',
    room: 'Laboratorio 3',
    teacher: 'Prof. Contreras',
    color: 'teal',
  },
  {
    id: 'bases-viernes',
    title: 'Bases de Datos',
    course: 'Bases de Datos',
    kind: 'class',
    day: 4,
    start: '09:00',
    end: '11:00',
    room: 'Laboratorio 3',
    teacher: 'Prof. Contreras',
    color: 'teal',
  },
  {
    id: 'fisica-martes',
    title: 'Física II',
    course: 'Física II',
    kind: 'class',
    day: 1,
    start: '09:00',
    end: '11:00',
    room: 'Aula 204',
    teacher: 'Prof. Rivas',
    color: 'rose',
  },
  {
    id: 'fisica-viernes',
    title: 'Física II',
    course: 'Física II',
    kind: 'class',
    day: 4,
    start: '07:00',
    end: '09:00',
    room: 'Aula 204',
    teacher: 'Prof. Rivas',
    color: 'rose',
  },
  {
    id: 'programacion-miercoles',
    title: 'Programación II',
    course: 'Programación II',
    kind: 'class',
    day: 2,
    start: '09:00',
    end: '11:00',
    room: 'Laboratorio 1',
    teacher: 'Prof. Salazar',
    color: 'violet',
  },
  {
    id: 'programacion-jueves',
    title: 'Programación II',
    course: 'Programación II',
    kind: 'class',
    day: 3,
    start: '10:00',
    end: '12:00',
    room: 'Laboratorio 1',
    teacher: 'Prof. Salazar',
    color: 'violet',
  },
  {
    id: 'ingles-miercoles',
    title: 'Inglés Técnico',
    course: 'Inglés Técnico',
    kind: 'class',
    day: 2,
    start: '11:00',
    end: '12:00',
    room: 'Aula 105',
    teacher: 'Prof. Medina',
    color: 'amber',
  },
  {
    id: 'ingles-viernes',
    title: 'Inglés Técnico',
    course: 'Inglés Técnico',
    kind: 'class',
    day: 4,
    start: '11:00',
    end: '12:00',
    room: 'Aula 105',
    teacher: 'Prof. Medina',
    color: 'amber',
  },
  {
    id: 'estudio-sabado',
    title: 'Repaso de la semana',
    course: 'Estudio',
    kind: 'study',
    day: 5,
    start: '09:00',
    end: '11:00',
    room: 'Biblioteca',
    teacher: 'Personal',
    color: 'slate',
  },

  // Evaluaciones y entregas de una sola vez
  {
    id: 'parcial-bd',
    title: 'Parcial de Bases de Datos',
    course: 'Bases de Datos',
    kind: 'exam',
    day: 2,
    date: '2026-12-02',
    start: '14:00',
    end: '16:00',
    room: 'Laboratorio 3',
    teacher: 'Prof. Contreras',
    color: 'rose',
  },
  {
    id: 'parcial-calculo',
    title: 'Parcial de Cálculo III',
    course: 'Cálculo III',
    kind: 'exam',
    day: 3,
    date: '2026-12-03',
    start: '07:00',
    end: '09:00',
    room: 'Aula 302',
    teacher: 'Prof. Rivas',
    color: 'rose',
  },
  {
    id: 'parcial-fisica',
    title: 'Parcial de Física II',
    course: 'Física II',
    kind: 'exam',
    day: 3,
    date: '2026-12-03',
    start: '08:00',
    end: '10:00',
    room: 'Laboratorio 2',
    teacher: 'Prof. Rivas',
    color: 'rose',
  },
  {
    id: 'entrega-bd',
    title: 'Entrega del proyecto de BD',
    course: 'Bases de Datos',
    kind: 'delivery',
    day: 4,
    date: '2026-12-04',
    start: '14:00',
    end: '16:00',
    room: 'Campus virtual UNEFA',
    teacher: 'Prof. Contreras',
    color: 'amber',
  },
  {
    id: 'entrega-programacion',
    title: 'Entrega del taller de árboles',
    course: 'Programación II',
    kind: 'delivery',
    day: 2,
    date: '2026-12-09',
    start: '18:00',
    end: '20:00',
    room: 'Campus virtual UNEFA',
    teacher: 'Prof. Salazar',
    color: 'amber',
  },
];

// ARCHIVO: main.ts
// FUNCIÓN: punto de entrada del frontend. Arranca la pantalla del producto.
// CONTIENE: una sola llamada a startScheduleView(); aquí no hay lógica de negocio.
// ASIGNACIÓN: Sprint 2 · conecta la funcionalidad src/schedules con el documento HTML.
// EJECUTA: startScheduleView(), que renderiza la semana y activa sus interacciones.
// DÓNDE CAMBIAR: si mañana agregas otra pantalla (mes, materias, detalle), importa su
//                vista y arráncala aquí. No pongas SQL ni llamadas fetch en este archivo.
import { startScheduleView } from '../../schedules/schedule.view.ts';

startScheduleView();

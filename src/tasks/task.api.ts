// ============================================================
// ARCHIVO:      src/tasks/task.api.ts
// FUNCIÓN:      es el cliente HTTP del frontend para las tareas.
// CONTIENE:     taskApi con list, create, update y remove usando request() de src/shared/http-client.ts.
// ASIGNACIÓN:   Sprint 2 · H2.4; ejemplo de cómo el navegador habla con tu API.
// EJECUTA:      lo consume task.view.ts cuando la pantalla de ejemplo está activa.
// DÓNDE CAMBIAR: crea src/<tu-funcionalidad>/<tu-funcionalidad>.api.ts y apunta a tus endpoints.
// ============================================================

// Llamadas del frontend a la API de tareas. Comparte los tipos con el servidor
// (task.model.ts): si cambias un campo, TypeScript te avisa en ambos lados.
import { request } from '../shared/http-client.ts';
import type { Task, TaskInput } from './task.model.ts';

export const taskApi = {
  list: () => request<Task[]>('/tasks'),
  create: (input: TaskInput) => request<Task>('/tasks', { method: 'POST', body: JSON.stringify(input) }),
  update: (id: number, input: TaskInput) =>
    request<Task>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(input) }),
  remove: (id: number) => request<void>(`/tasks/${id}`, { method: 'DELETE' }),
};

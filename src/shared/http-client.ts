// ============================================================
// ARCHIVO:      src/shared/http-client.ts
// FUNCIÓN:      centraliza las peticiones fetch del frontend hacia /api.
// CONTIENE:     request<T>(path, init) con manejo de errores HTTP y respuestas 204.
// ASIGNACIÓN:   Sprint 2 · H2.4; lo usan los *.api.ts de cada funcionalidad.
// EJECUTA:      cada llamada del navegador pasa por aquí; el proxy de Vite reenvía /api a Express.
// DÓNDE CAMBIAR: si cambias la forma de los errores de la API, actualiza este archivo y sus consumidores.
// ============================================================

// Cliente HTTP genérico del frontend. Cada funcionalidad (por ejemplo src/tasks/task.api.ts)
// lo usa para hablar con la API; aquí no hay nada de ninguna funcionalidad en particular.

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as {
      error?: string;
      issues?: { message: string }[];
    };
    // Si Zod rechazó los datos, mostramos su mensaje concreto (ej.: "El título es obligatorio").
    throw new Error(body.issues?.[0]?.message ?? body.error ?? `Error ${response.status}`);
  }
  return (response.status === 204 ? undefined : await response.json()) as T;
}

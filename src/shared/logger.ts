// ============================================================
// ARCHIVO:      src/shared/logger.ts
// FUNCIÓN:      imprime mensajes de la aplicación con marca de tiempo y respeta el modo DEBUG.
// CONTIENE:     logger.info, logger.error y logger.debug; debug solo aparece si DEBUG=true.
// ASIGNACIÓN:   Sprint 2 · H2.2 (modo DEBUG equivalente a #ifdef en C).
// EJECUTA:      lo usan server.ts, create-app.ts y las rutas para registrar lo importante.
// DÓNDE CAMBIAR: el formato de cada línea está en stamp(); el filtro de debug en debugEnabled.
// ============================================================

// Registro mínimo. `debug` solo escribe cuando DEBUG=true (historia H2.2).
// En producción no debe aparecer ningún mensaje de depuración.

const debugEnabled = process.env.DEBUG === 'true';

function stamp(): string {
  return new Date().toISOString();
}

export const logger = {
  info(message: string): void {
    console.log(`${stamp()} INFO  ${message}`);
  },
  error(message: string, error?: unknown): void {
    console.error(`${stamp()} ERROR ${message}`, error ?? '');
  },
  debug(message: string): void {
    if (debugEnabled) console.log(`${stamp()} DEBUG ${message}`);
  },
};

// ============================================================
// ARCHIVO:      src/shared/config.ts
// FUNCIÓN:      lee y valida la configuración del proceso desde las variables de entorno.
// CONTIENE:     Config, required() y loadConfig() con PORT, DATABASE_URL y DEBUG.
// ASIGNACIÓN:   Sprint 2 · H2.2 (configuración por entorno y modo DEBUG).
// EJECUTA:      lo llama src/app/server.ts al arrancar; falla con un mensaje claro si falta una variable.
// DÓNDE CAMBIAR: los valores van en .env (copia .env.example); no escribas secretos en este archivo.
// ============================================================

// Configuración por entorno (Unidad 1).
// Equivale a la "compilación condicional" de C: el mismo código se comporta
// distinto según las variables de entorno, sin cambiar una línea.

export type Config = {
  port: number;
  databaseUrl: string;
  debug: boolean;
  isProduction: boolean;
};

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}. Copia .env.example a .env y revisa sus valores.`);
  }
  return value;
}

export function loadConfig(): Config {
  return {
    port: Number(process.env.PORT ?? 3000),
    databaseUrl: required('DATABASE_URL'),
    debug: process.env.DEBUG === 'true',
    isProduction: process.env.NODE_ENV === 'production',
  };
}

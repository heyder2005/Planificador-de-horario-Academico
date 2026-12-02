// ============================================================
// ARCHIVO:      tests/integration/global-setup.ts
// FUNCIÓN:      prepara la base de pruebas antes de ejecutar la suite de integración.
// CONTIENE:     lectura de TEST_DATABASE_URL y migrate(url, { reset: true }).
// ASIGNACIÓN:   Sprint 2 · H5.1/H10.2.
// EJECUTA:      lo llama Vitest automáticamente al iniciar el proyecto integration.
// DÓNDE CAMBIAR: solo toca TEST_DATABASE_URL; nunca apuntes esto a la base de desarrollo.
// ============================================================

// Antes de las pruebas de integración: apunta a la base de PRUEBAS y la deja limpia.
// Así las pruebas nunca tocan tus datos de desarrollo.
import { migrate } from '../../db/migrate.ts';

export default async function setup(): Promise<void> {
  try {
    process.loadEnvFile('.env');
  } catch {
    // En CI no hay .env: las variables llegan desde el workflow.
  }
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error('Falta TEST_DATABASE_URL. Revisa tu .env (cópialo de .env.example).');
  }
  await migrate(url, { reset: true });
}

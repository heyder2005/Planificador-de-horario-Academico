// ============================================================
// ARCHIVO:      vitest.config.ts
// FUNCIÓN:      separa las pruebas unitarias de las de integración.
// CONTIENE:     proyectos unit e integration, globalSetup de integración y fileParallelism.
// ASIGNACIÓN:   Sprint 2 · H2.4 y H5.1.
// EJECUTA:      npm test (unit) y npm run test:integration (API + PostgreSQL).
// DÓNDE CAMBIAR: agrega aquí un nuevo proyecto de pruebas solo si necesitas otra base o entorno.
// ============================================================

// Dos grupos de pruebas:
//   unit         rápidas, sin base de datos       → npm test
//   integration  API + PostgreSQL de pruebas real  → npm run test:integration
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'integration',
          include: ['tests/integration/**/*.test.ts'],
          globalSetup: ['tests/integration/global-setup.ts'],
          fileParallelism: false,
        },
      },
    ],
  },
});

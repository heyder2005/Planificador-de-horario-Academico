// ============================================================
// ARCHIVO:      vite.config.ts
// FUNCIÓN:      configura Vite para servir el frontend y empaquetarlo para producción.
// CONTIENE:     root src/app/web, build a dist/web y proxy de /api al puerto 3000.
// ASIGNACIÓN:   Sprint 2 · H2.3 (build de producción).
// EJECUTA:      npm run dev:web (5173) y npm run build (dist/web).
// DÓNDE CAMBIAR: el puerto y el proxy están en server; la salida en build.outDir.
// ============================================================

// Vite sirve el frontend en desarrollo (http://localhost:5173) y lo empaqueta para producción.
// En desarrollo, toda petición a /api se reenvía al servidor Express en el puerto 3000.
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src/app/web',
  build: {
    outDir: '../../../dist/web',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});

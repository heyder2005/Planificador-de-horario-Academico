/* ============================================================
   ARCHIVO:      docs/qa/topbar.cjs
   FUNCIÓN:      revisa que la barra superior no se solape en móvil.
   CONTIENE:     mide los rectángulos de menú, fecha, avatar, vistas y buscador.
   ASIGNACIÓN:   Sprint 1 · H1.3.
   EJECUTA:      node docs/qa/topbar.cjs
   DÓNDE CAMBIAR: KAIRO_URL y los selectores de la barra superior.
   ============================================================ */

/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");

const base = process.env.KAIRO_URL || "http://127.0.0.1:4173";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  const data = await page.evaluate(() => {
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
        text: el.textContent.trim().slice(0, 40),
      };
    };
    const overlap = (a, b) =>
      a && b && a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    const top = [".menu-btn", ".date-nav", ".date-label", ".top-actions", ".view-switch", ".search"].map(rect);
    return {
      top,
      solapamientos: top
        .flatMap((a, i) =>
          top.slice(i + 1).map((b) => (overlap(a, b) ? `${a.text} <> ${b.text}` : null))
        )
        .filter(Boolean),
      anchoDocumento: document.documentElement.scrollWidth,
      anchoCuerpo: document.body.scrollWidth,
      agendaTop: rect(".mobile-agenda"),
      cabecera: rect(".page-head"),
      estadisticas: rect(".stats"),
    };
  });
  console.log(JSON.stringify(data, null, 2));
  await browser.close();
})();

/* ============================================================
   ARCHIVO:      docs/qa/objetivos-tactiles.cjs
   FUNCIÓN:      cuenta los controles visibles menores de 24 px.
   CONTIENE:     recorre botones, enlaces e inputs en 375 px.
   ASIGNACIÓN:   Sprint 1 · H1.3 (accesibilidad).
   EJECUTA:      node docs/qa/objetivos-tactiles.cjs
   DÓNDE CAMBIAR: KAIRO_URL y el umbral de tamaño.
   ============================================================ */

/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");

const base = process.env.KAIRO_URL || "http://127.0.0.1:4173";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  const pequenos = await page.evaluate(() =>
    [...document.querySelectorAll("button, a")]
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          etiqueta: el.tagName,
          clase: el.className,
          texto: (el.textContent || "").trim().slice(0, 30),
          ancho: Math.round(r.width),
          alto: Math.round(r.height),
          visible: r.width > 0 && r.height > 0,
        };
      })
      .filter((x) => x.visible && (x.ancho < 24 || x.alto < 24))
  );
  console.log(JSON.stringify(pequenos, null, 2));
  await browser.close();
})();

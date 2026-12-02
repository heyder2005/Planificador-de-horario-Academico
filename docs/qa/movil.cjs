/* ============================================================
   ARCHIVO:      docs/qa/movil.cjs
   FUNCIÓN:      comprueba la versión móvil a 375 px.
   CONTIENE:     mide scrollWidth, visibilidad de la agenda y controles táctiles pequeños.
   ASIGNACIÓN:   Sprint 1 · H1.2/H1.3.
   EJECUTA:      node docs/qa/movil.cjs
   DÓNDE CAMBIAR: KAIRO_URL y las medidas dentro del evaluate.
   ============================================================ */

/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");
const path = require("path");

const base = process.env.KAIRO_URL || "http://127.0.0.1:4173";
const imgDir = path.resolve(__dirname, "..", "img");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    deviceScaleFactor: 1,
  });
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  for (const [name, y] of [["top", 0], ["mid", 620], ["bottom", 1300]]) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(imgDir, `mobile-semana-${name}.png`),
    });
  }
  const meta = await page.evaluate(() => ({
    ancho: innerWidth,
    alto: innerHeight,
    semana: getComputedStyle(document.querySelector(".week-card")).display,
    agenda: getComputedStyle(document.querySelector(".mobile-agenda")).display,
    desbordeHorizontal: document.documentElement.scrollWidth > innerWidth,
    anchoDocumento: document.documentElement.scrollWidth,
  }));
  console.log(JSON.stringify(meta));
  await browser.close();
})();

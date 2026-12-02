/* ============================================================
   ARCHIVO:      docs/qa/captura-lighthouse.cjs
   FUNCIÓN:      genera la captura del informe Lighthouse.
   CONTIENE:     abre el HTML del informe y captura la zona de puntajes.
   ASIGNACIÓN:   Sprint 1 · H1.3.
   EJECUTA:      node docs/qa/captura-lighthouse.cjs
   DÓNDE CAMBIAR: las rutas del informe y la captura al inicio del archivo.
   ============================================================ */

/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");
const path = require("path");
const { pathToFileURL } = require("url");

const imgDir = path.resolve(__dirname, "..", "img");
const report = path.resolve(imgDir, "lighthouse-clon.report.report.html");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(pathToFileURL(report).href, { waitUntil: "load" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(imgDir, "lighthouse-clon.png") });
  console.log(await page.title());
  await browser.close();
})();

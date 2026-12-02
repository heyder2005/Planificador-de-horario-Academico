/* ============================================================
   ARCHIVO:      docs/qa/flujos.cjs
   FUNCIÓN:      prueba los flujos interactivos del clon.
   CONTIENE:     choque, detalle, modal, búsqueda y descarga .ics.
   ASIGNACIÓN:   Sprint 1 · H1.2/H1.3.
   EJECUTA:      node docs/qa/flujos.cjs
   DÓNDE CAMBIAR: KAIRO_URL y los textos/selectores de cada flujo.
   ============================================================ */

/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");
const fs = require("fs");
const os = require("os");
const path = require("path");

const base = process.env.KAIRO_URL || "http://127.0.0.1:4173";
const out = fs.mkdtempSync(path.join(os.tmpdir(), "kairo-qa-"));

function parseICS(text) {
  return {
    lineas: text.split(/\r?\n/).length,
    tieneCRLF: text.includes("\r\n"),
    tieneZonaHoraria:
      text.includes("BEGIN:VTIMEZONE") && text.includes("TZID:America/Caracas"),
    tieneVEVENT: text.includes("BEGIN:VEVENT"),
    tieneUID: /UID:.+@kairo\.local/.test(text),
    tieneDTSTAMP: /DTSTAMP:\d{8}T\d{6}Z/.test(text),
    tieneTZID: /DTSTART;TZID=America\/Caracas:\d{8}T\d{4}00/.test(text),
    tieneTodoElDia: /DTSTART;VALUE=DATE:\d{8}/.test(text),
    lineaMaxima: Math.max(...text.split(/\r?\n/).map((line) => Buffer.byteLength(line, "utf8"))),
  };
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    acceptDownloads: true,
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  const result = {};

  // Semana -> detalle con choque
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  result.tituloSemana = await page.title();
  result.eventosSemana = await page.locator("[data-event-id]").count();
  await page.locator('[data-event-id="parcial-calculo"]').first().click();
  await page.waitForLoadState("networkidle");
  result.urlDetalle = page.url();
  result.tituloChoque = (await page.locator("#conflictTitle").textContent()).trim();
  result.textoChoque = (await page.locator("#conflictText").textContent()).trim();
  const [detailDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("[data-export-ics]").first().click(),
  ]);
  const detailFile = path.join(out, detailDownload.suggestedFilename());
  await detailDownload.saveAs(detailFile);
  result.icsDetalle = parseICS(fs.readFileSync(detailFile, "utf8"));

  // Modal para crear evento
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  await page.locator("[data-open-modal]").first().click();
  await page.locator("#newTitle").fill("Prueba QA Kairo");
  await page.locator("#newSubject").fill("Laboratorio de Pruebas");
  await page.locator("#newDate").fill("2026-12-04");
  await page.locator("#newStart").fill("13:00");
  await page.locator("#newEnd").fill("14:00");
  await page.locator("#newRoom").fill("Aula 999");
  await page.locator("#eventForm button[type=submit]").click();
  await page.waitForTimeout(300);
  result.avisoCreacion = (await page.locator("[data-toast-text]").textContent()).trim();
  result.eventoCreado = await page.getByText("Prueba QA Kairo").count();

  // Buscador
  await page.locator("#search").fill("FÃ­sica");
  await page.waitForTimeout(250);
  result.estadoBusqueda = (await page.locator("#searchStatus").textContent()).trim();
  result.eventosBusqueda = await page.locator(".week-event, .agenda-event").count();

  // ICS de la semana
  await page.locator("#search").fill("");
  const [weekDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("[data-export-ics]").first().click(),
  ]);
  const weekFile = path.join(out, weekDownload.suggestedFilename());
  await weekDownload.saveAs(weekFile);
  result.icsSemana = parseICS(fs.readFileSync(weekFile, "utf8"));

  // Mes
  await page.goto(`${base}/html/listado.html`, { waitUntil: "networkidle" });
  result.tituloMes = await page.title();
  result.etiquetaMes = (await page.locator("#monthLabel").textContent()).trim();
  result.fichasMes = await page.locator(".month-chip").count();
  await page.locator("[data-month-next]").click();
  await page.waitForTimeout(120);
  result.etiquetaMesSiguiente = (await page.locator("#monthLabel").textContent()).trim();
  await page.locator("[data-month-prev]").click();
  const [monthDownload] = await Promise.all([
    page.waitForEvent("download"),
    page.locator("[data-export-ics]").first().click(),
  ]);
  const monthFile = path.join(out, monthDownload.suggestedFilename());
  await monthDownload.saveAs(monthFile);
  result.icsMes = parseICS(fs.readFileSync(monthFile, "utf8"));

  // 375 px
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${base}/html/index.html`, { waitUntil: "networkidle" });
  result.movil = await page.evaluate(() => ({
    anchoDocumento: document.documentElement.scrollWidth,
    semana: getComputedStyle(document.querySelector(".week-card")).display,
    agenda: getComputedStyle(document.querySelector(".mobile-agenda")).display,
    objetivosPequenos: [...document.querySelectorAll("button, a")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
    }).length,
  }));

  // Detalle sin choque
  await page.goto(`${base}/html/detalle.html?event=ingles-lun`, { waitUntil: "networkidle" });
  result.tituloSinChoque = (await page.locator("#conflictTitle").textContent()).trim();
  result.claseSinChoque = await page.locator("#conflictBox").getAttribute("class");

  result.errores = errors;
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
})();

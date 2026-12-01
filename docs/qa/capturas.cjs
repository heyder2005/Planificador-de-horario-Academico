/* eslint-disable @typescript-eslint/no-require-imports -- script de QA ejecutado con CommonJS */
const { chromium } = require("playwright");
const path = require("path");

const base = process.env.KAIRO_URL || "http://127.0.0.1:4173";
const imgDir = path.resolve(__dirname, "..", "img");
const pages = [
  ["semana", "/html/index.html"],
  ["mes", "/html/listado.html"],
  ["detalle", "/html/detalle.html?event=parcial-calculo"],
];

(async () => {
  const browser = await chromium.launch();
  const results = [];
  for (const [name, route] of pages) {
    for (const width of [1280, 375]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("pageerror", (err) => errors.push(err.message));
      await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      await page.screenshot({
        path: path.join(imgDir, `clon-${name}-${width}.png`),
        fullPage: true,
      });
      results.push({
        name,
        width,
        errors,
        title: await page.title(),
        alto: await page.evaluate(() => document.documentElement.scrollHeight),
      });
      await page.close();
    }
  }
  await browser.close();
  console.log(JSON.stringify(results, null, 2));
})();

# Lighthouse de la recreación Kairo

Comparación del sitio de referencia (Google Calendar, embed público de feriados) y la
recreación de tres pantallas del Sprint 1.

## Método

- Fecha: 30 de noviembre de 2026.
- Lighthouse 13.6.0 con Chromium 1248 (Playwright) en modo headless.
- Categorías auditadas: Accesibilidad, Buenas prácticas y SEO. El runner no incluyó la
  categoría de Rendimiento.
- Original: vista de semana del embed público
  `calendar.google.com/calendar/embed?src=...&ctz=America/Bogota`.
- Kairo: `clon/html/index.html`, `clon/html/listado.html` y `clon/html/detalle.html`, servidos en
  `http://127.0.0.1:4173/html/`.

## Resultados

| Pantalla | Accesibilidad | Buenas prácticas | SEO |
| --- | ---: | ---: | ---: |
| Original (semana) | 100 | 100 | 80 |
| Kairo · Semana | **100** | **100** | **100** |
| Kairo · Mes | **100** | **100** | **100** |
| Kairo · Detalle | **100** | **100** | **100** |

![Informe Lighthouse de Kairo](img/lighthouse-clon.png)

Los informes completos están en `img/lighthouse-clon.report.report.html`,
`img/lighthouse-clon.report.report.json`, `img/lighthouse-clon-mes.json` y
`img/lighthouse-clon-detalle.json`.

## Problemas corregidos

1. **SEO sin descripción.** El original falla la auditoría “Document does not have a meta
   description”. Kairo incluye `meta description`, `title` por pantalla, `lang="es"`,
   `theme-color` y Open Graph. Resultado: 80 → 100.
2. **Auditorías de accesibilidad.** La primera pasada de Kairo obtuvo 91: un `aria-hidden`
   envolvía botones focusables, el botón de fecha tenía un `aria-label` que no incluía el
   texto visible y una nota usaba gris claro de 10 px con contraste 2.56:1. Se corrigieron
   los tres y se oscureció el gris de apoyo. Resultado: 91 → 100.
3. **Consola y favicon.** El navegador pedía `/favicon.ico` y recibía 404. Se agregó un
   favicon SVG propio. Resultado: Buenas prácticas 96 → 100 y 0 errores de consola.

## Comprobaciones de experiencia

- A 375 px: `document.documentElement.scrollWidth = 375`, sin desplazamiento horizontal.
- A 375 px se oculta la rejilla semanal y se muestra la agenda vertical.
- Controles táctiles revisados: 0 elementos visibles por debajo de 24 px; los enlaces y
  botones principales usan un área de 44 px.
- Flujos probados con Playwright: abrir el detalle de un choque, crear un evento, buscar
  “Física”, exportar `.ics` desde semana, mes y detalle, y navegar entre meses.
- El `.ics` exportado cumple: CRLF, `BEGIN:VTIMEZONE`, `TZID=America/Caracas`, `UID`,
  `DTSTAMP` en UTC, eventos de todo el día con `VALUE=DATE` y líneas de máximo 75 octetos.
- 0 errores de consola en las seis combinaciones de pantalla y ancho.

## Limitaciones

- No se auditó Rendimiento porque el runner usado no expone esa categoría.
- El original exige una cuenta para la app completa; se auditó el embed público, que
  comparte la misma interfaz de calendario.
- La recreación es estática y no representa la carga real de la API de Google.

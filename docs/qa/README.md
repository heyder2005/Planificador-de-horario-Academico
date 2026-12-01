# Pruebas de Kairo con Playwright

Scripts usados para comprobar la recreación antes de la entrega. Generan las capturas de
`docs/img/` y comprueban los flujos principales.

## Preparación

```powershell
npm install
npx playwright install chromium
python -m http.server 4173 --directory clon
```

Los scripts usan `http://127.0.0.1:4173` y abren las páginas bajo `/html/`. Para usar otro puerto:

```powershell
$env:KAIRO_URL = "http://127.0.0.1:5000"
```

## Scripts

| Archivo | Qué comprueba |
| --- | --- |
| `capturas.cjs` | Capturas de semana, mes y detalle a 1280 y 375 px; errores de consola |
| `movil.cjs` | Agenda móvil y ausencia de desplazamiento horizontal |
| `topbar.cjs` | Reparto del topbar a 375 px y solapamientos |
| `flujos.cjs` | Choque, detalle, creación, búsqueda y exportación `.ics` |
| `objetivos-tactiles.cjs` | Controles visibles menores de 24 px |
| `captura-lighthouse.cjs` | Captura del informe de Lighthouse |

Los archivos usan la extensión `.cjs` porque el proyecto declara `"type": "module"` en
`package.json` y estos scripts se ejecutan con `require`.

## Ejecución

```powershell
node docs/qa/capturas.cjs
node docs/qa/movil.cjs
node docs/qa/topbar.cjs
node docs/qa/flujos.cjs
node docs/qa/objetivos-tactiles.cjs
node docs/qa/captura-lighthouse.cjs
```

`flujos.cjs` guarda las descargas en una carpeta temporal del sistema y no ensucia el repositorio.

## Resultados esperados

- `capturas.js`: seis capturas y `errors: []` en cada combinación.
- `movil.js`: `scrollWidth: 375`, `.week-card` oculta y `.mobile-agenda` visible.
- `topbar.js`: `docX: 375` y sin solapamientos reales.
- `flujos.js`: `#conflictTitle` igual a «Choque detectado», `.ics` con `VTIMEZONE` y líneas ≤ 75
  octetos, y `errors: []`.
- `objetivos-tactiles.js`: arreglo vacío.
- Lighthouse: 100 en accesibilidad, buenas prácticas y SEO en las tres pantallas.

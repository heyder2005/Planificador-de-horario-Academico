# Sprint 1 · Ingeniería inversa

Recreación de tres pantallas del sitio de referencia (historia H1.2), en **HTML, CSS y
JavaScript puro**, sin TypeScript ni frameworks.

## Estructura

```text
clon/
  html/       Las tres pantallas
  css/        Hoja de estilos
  js/         Lógica de la recreación
  assets/     Iconos y recursos
```

## Ficha de archivos

| Archivo | Función | Asignación | Qué ejecuta |
| --- | --- | --- | --- |
| `html/index.html` | Vista semanal | Pantalla de entrada (`data-page="semana"`) | Carga CSS y JS; `renderWeek()` |
| `html/listado.html` | Vista mensual y agenda | Pantalla de mes (`data-page="mes"`) | Carga CSS y JS; `renderMonth()` |
| `html/detalle.html` | Detalle de un evento | Pantalla de detalle (`data-page="detalle"`) | Lee `?event=`; `renderDetail()` |
| `css/styles.css` | Sistema visual completo | Las tres pantallas | Estilos, layout y responsive |
| `js/main.js` | Datos, render, choques e `.ics` | Las tres pantallas | `init()` y la vista de `data-page` |
| `assets/favicon.svg` | Icono de la pestaña | Las tres pantallas | Solo recurso visual |

## Pantallas

| Pantalla | Archivo |
| --- | --- |
| Semana | `html/index.html` |
| Mes | `html/listado.html` |
| Detalle | `html/detalle.html` |

## Cómo verla

Sirve la carpeta `clon/` y abre la ruta `html/`:

```powershell
python -m http.server 4173 --directory clon
```

Luego visita <http://localhost:4173/html/>.

También puedes abrir `html/index.html` directamente con Live Server de VS Code.

## Reglas de la entrega

1. Estudia el sitio con DevTools y documenta lo que encuentres en `docs/ingenieria-inversa.md`.
2. Usa tu propia marca: nombre, logo, colores e imágenes tuyos.
3. Verifica que se vea bien a 375 px (teléfono) y a 1280 px (computador).

Desde el Sprint 2 el producto se construye en `src/` con TypeScript.

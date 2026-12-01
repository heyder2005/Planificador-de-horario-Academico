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

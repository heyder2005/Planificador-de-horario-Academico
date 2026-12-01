# Ingeniería inversa · Google Calendar

> **Historia H1.1.** Estudio del sitio de referencia con DevTools (Elements, Computed,
> Network, Application y Lighthouse). Las capturas están en `docs/img/`.
>
> **Sitio de referencia:** Google Calendar (`calendar.google.com`).
> **Producto propio:** Planificador de Horario Académico.
> **Regla respetada:** se recrea la experiencia, no la marca. No se descargaron ni
> reutilizaron archivos, logos, tipografías ni imágenes de Google. Tampoco se recrearon
> pantallas de inicio de sesión ni de pago.

## 0. Cómo se estudió

La aplicación completa exige una cuenta de Google. Para inspeccionar la experiencia real
sin pedir credenciales se usó el **embed público** de un calendario de feriados
(`calendar.google.com/calendar/embed?src=...`), que renderiza la misma interfaz de
calendario: barra superior, vista de semana, mes y agenda, grilla horaria y eventos.

Pasos seguidos:

1. Abrir el embed en Chromium y fijar un viewport de 1500 × 1050.
2. **Elements**: contar etiquetas, revisar jerarquía, landmarks y roles ARIA.
3. **Computed**: leer color, tipografía, radios, bordes y espaciados de los elementos clave.
4. **Network → Fetch/XHR**: identificar la petición de eventos y guardar un ejemplo de JSON.
5. **Application**: revisar `localStorage`, cookies y parámetros de la URL.
6. **Lighthouse**: ejecutar la auditoría sobre la vista de semana.
7. Capturar las tres vistas y recortar las zonas que sustentan cada hallazgo.

> Limitación honesta: el embed no permite crear eventos ni abrir el modal de edición.
> Por eso el análisis se concentra en las vistas pública y de consulta, que son las que
> se recrean en `clon/`.

## 1. Estructura (Elements)

- La página usa `header`, `main` y dos `nav`, pero **no** usa `section`, `article` ni
  `table`. El layout principal es una mezcla de `div` con `role="grid"`,
  `role="row"`, `role="gridcell"` y `role="columnheader"`.
- En la vista de semana se contaron **571 nodos**: 287 `div`, 151 `span`, 21 `h2`,
  11 `button`, 2 `nav`, 1 `header` y 1 `main`.
- La semántica visual está bien resuelta con ARIA, pero el exceso de `div` hace que el
  DOM sea profundo y difícil de mantener. Un `<table>` real para la grilla semanal
  habría dado filas/columnas y navegación por teclado sin tanto ARIA manual.

![Estructura del DOM y zonas principales](img/hallazgo-01-estructura.png)

## 2. Layout y responsive

- `main` es `display: grid`; la vista de semana tiene **7 columnas** (lunes a domingo) y
  una columna de horas a la izquierda.
- La barra superior es `flex`; el selector de vista es un botón tipo píldora con radio
  de 18 px.
- En escritorio el calendario ocupa todo el ancho. En pantallas angostas el embed
  **comprime** las 7 columnas en lugar de cambiar a una vista de lista; los títulos de
  los eventos se cortan y los objetivos táctiles quedan pequeños.
- La vista de agenda sí es una lista vertical, pero el embed no la elige
  automáticamente al reducir el ancho.

![Grilla semanal de 7 columnas](img/hallazgo-05-grid-semana.png)

## 3. Sistema de diseño (Elements → Computed)

| Elemento | Valor observado |
| --- | --- |
| Color principal | `#0B57D0` (azul de acciones y día actual) |
| Azul suave | `#C2E7FF` (selección y fondos de énfasis) |
| Fondo de la app | `#F0F4F9` |
| Superficie / tarjeta | `#FFFFFF` |
| Color de evento | `#7986CB` (píldora lila del calendario) |
| Texto secundario / bordes | `#747775` |
| Tipografía de títulos | `"Google Sans"`, sans-serif |
| Tipografía de texto | `"Google Sans Text"`, `"Google Sans"`, Helvetica, Arial, sans-serif |
| Tamaño base | `16px` |
| Radio de la app | `28px` |
| Radio de botones | `18px` (píldoras) y `16px` (iconos) |
| Radio de menús | `8px` |
| Espaciado típico | múltiplos de 8 px (8, 16, 24, 32) |

El sistema es **Material 3**: superficies suaves, bordes de 1 px, sombras casi
imperceptibles, píldoras para acciones y una paleta muy contenida. La marca aparece en
el logo y en los colores de los calendarios, no en la estructura.

![Paleta observada](img/hallazgo-02-colores.png)

## 4. Tipografía y jerarquía

- Base de 16 px; los números de día de la semana usan 20 px y peso 400.
- La fecha grande del día actual se muestra en un círculo azul de 48 px.
- Los títulos de eventos usan 12–13 px, peso 500; la información secundaria (hora,
  calendario) baja a 11–12 px.
- La jerarquía se logra más por **color y tamaño** que por peso: casi todo el texto
  visible está en peso 400/500, con muy pocos negritos.

![Tipografía y barra superior](img/hallazgo-03-tipografia.png)

## 5. Barra superior y navegación

- Botón **Hoy** en píldora con borde de 1 px.
- Flechas anterior/siguiente con iconos de 24 px y área táctil de 40–48 px.
- Rango de fechas como botón que abre un menú (`noviembre – diciembre 2026`).
- Selector de vista (`Semana`, `Mes`, `Agenda`) en otra píldora.
- Acciones secundarias: ayuda, configuración, imprimir y “Agregar a Google Calendar”.
- En 375 px estos controles no caben en una sola fila; el embed los comprime y pierde
  legibilidad. Es una de las tres mejoras de la recreación.

![Barra superior y controles](img/hallazgo-04-navegacion.png)

## 6. Eventos y chips

- Los eventos de todo el día son píldoras lilas (`#7986CB`) con texto blanco de 12 px.
- Los eventos con hora se dibujan como bloques dentro de la columna del día; el color
  del calendario es el principal diferenciador.
- En la vista mensual los títulos largos se recortan con puntos suspensivos
  (“Daylight Saving Time e…”), y el chip no muestra hora ni lugar.
- El chip tiene poca altura (≈ 22–24 px), por debajo del mínimo táctil recomendado de
  44 × 44 px. En móvil se vuelve difícil acertar.
- La información no depende solo del color para lectores de pantalla (hay texto
  accesible), pero visualmente sí: dos calendarios con colores parecidos se confunden.

![Chips de eventos en la semana](img/hallazgo-06-evento.png)

## 7. Vista de mes

- Grilla de 7 columnas por 5–6 filas; cada celda muestra el número de día y los chips
  de eventos.
- El mes anterior/siguiente se muestra en gris claro para dar contexto.
- El día actual se marca con un círculo azul y número blanco.
- Los eventos se apilan sin límite visible; con muchos eventos la celda se desborda o
  recorta. No hay indicador “+3 más” en el embed.
- En 375 px la grilla de 7 columnas queda ilegible; la recreación cambia a una lista
  de días con sus eventos.

![Vista mensual](img/hallazgo-07-mes.png)

## 8. Vista de agenda

- Lista vertical agrupada por fecha; el número del día es grande (24 px) y el mes/día
  de la semana va en mayúsculas pequeñas.
- Cada fila muestra una píldora de color, “Todo el día” o la hora, y el título.
- Es la vista más cómoda en móvil, pero el embed no la selecciona automáticamente.
- La fila completa es un botón, lo que da un objetivo táctil amplio; buen patrón para
  copiar en la versión propia.

![Vista de agenda](img/hallazgo-08-agenda.png)

## 9. Red (Network → Fetch/XHR)

- La carga inicial hizo **28 peticiones**: el HTML, dos bundles de CSS/JS desde
  `www.gstatic.com`, la fuente Google Sans desde `fonts.gstatic.com`, `apis.google.com/js/api.js`
  y la petición de datos a `clients6.google.com`.
- La petición de eventos es un `GET` a:
  `https://clients6.google.com/calendar/v3/calendars/{calendarId}/events`
  con `singleEvents=true`, `timeMin`, `timeMax`, `maxResults=250` y `timeZone`.
- La respuesta es JSON con esta forma resumida:

```json
{
  "kind": "calendar#events",
  "summary": "Holidays in United States",
  "timeZone": "UTC",
  "accessRole": "reader",
  "items": [
    {
      "kind": "calendar#event",
      "id": "20261126_1g5us79unrs6ecmqdes63fqi30",
      "status": "confirmed",
      "summary": "Thanksgiving Day",
      "start": { "date": "2026-11-26" },
      "end": { "date": "2026-11-27" },
      "iCalUID": "20261126_1g5us79unrs6ecmqdes63fqi30@google.com",
      "eventType": "default"
    }
  ]
}
```

- Para eventos con hora, `start` y `end` usan `dateTime` en lugar de `date`.
- La API key viaja en la URL (`key=...`). En un embed público no es un secreto, pero
  confirma que **toda clave del lado del cliente es visible**; en el producto propio no
  se debe poner una clave privada en el navegador.
- Oportunidad: la recreación no hace peticiones de red; usa datos locales y tres
  archivos estáticos.

![Respuesta JSON real de la API de eventos](img/hallazgo-09-red.png)

## 10. Estado (Application)

- El estado principal vive en la **URL**: `src` (calendario), `ctz` (zona horaria),
  `mode` (`WEEK`, `MONTH`, `AGENDA`) y `dates` (rango).
- `localStorage` está vacío en el embed; no se encontraron claves propias.
- Cookies visibles para JavaScript: `SEARCH_SAMESITE` y `OTZ` (preferencias de Google),
  no el estado del calendario.
- Esto es una buena decisión de diseño: una URL puede compartirse, recargarse y
  marcarse como favorita sin perder la vista. La recreación usa el mismo principio para
  el evento seleccionado (`html/detalle.html?event=parcial-calculo`).

![Evidencia de URL, localStorage y cookies](img/hallazgo-11-estado.png)

## 11. Lighthouse

Auditoría ejecutada sobre la vista de semana del embed:

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | No medido por el runner (sin categoría de performance) | No medido por el mismo runner |
| Accesibilidad | **100** (22/22) | **100** |
| Buenas prácticas | **100** (4/4) | **100** |
| SEO | **80** (4/5) | **100** |

El único fallo de SEO es **“Document does not have a meta description”**. La recreación
incluye `meta description`, `title` descriptivo y `lang="es"`. La accesibilidad del
original ya es excelente; el problema no es el puntaje sino la experiencia en móvil y el
recorte de contenido.

![Informe Lighthouse del original](img/hallazgo-10-lighthouse.png)

El detalle de la medición posterior y los informes completos están en
[`lighthouse-clon.md`](./lighthouse-clon.md).

![Lighthouse de la recreación Kairo](img/lighthouse-clon.png)

## 12. Hallazgos (resumen)

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | DOM con 571 nodos y 287 `div`; usa ARIA en vez de una tabla semántica | `img/hallazgo-01-estructura.png` |
| 2 | Layout de 7 columnas fijas que se comprime en móvil | `img/hallazgo-05-grid-semana.png` |
| 3 | Paleta Material 3 muy contenida: azul `#0B57D0`, fondo `#F0F4F9`, evento `#7986CB` | `img/hallazgo-02-colores.png` |
| 4 | Google Sans Text 16 px; jerarquía por tamaño y color, no por peso | `img/hallazgo-03-tipografia.png` |
| 5 | Barra superior con Hoy, flechas, rango, vista y acciones; no cabe en 375 px | `img/hallazgo-04-navegacion.png` |
| 6 | Chips de evento de 22–24 px, título recortado y color como único diferenciador visual | `img/hallazgo-06-evento.png` |
| 7 | Vista mensual sin indicador “+N más”; títulos largos se cortan | `img/hallazgo-07-mes.png` |
| 8 | Vista de agenda es la más usable en móvil, pero no se activa automáticamente | `img/hallazgo-08-agenda.png` |
| 9 | 28 peticiones iniciales; API de eventos con `singleEvents`, `timeMin/timeMax` y `maxResults` | `img/hallazgo-09-red.png` |
| 10 | Estado en la URL (`src`, `ctz`, `mode`, `dates`); `localStorage` vacío | `img/hallazgo-11-estado.png` |
| 11 | Lighthouse: 100 accesibilidad, 100 buenas prácticas, 80 SEO por falta de meta description | `img/hallazgo-10-lighthouse.png` |

## 13. Tres mejoras que hice en mi versión (H1.3)

1. **SEO completo.** Agregué `meta description`, `title` por pantalla, `lang="es"`,
   `theme-color` y Open Graph. El original pierde 20 puntos por no tener descripción;
   la recreación busca 100 en SEO.
2. **Responsive real a 375 px.** En la recreación, la vista de semana se convierte en
   una agenda vertical por debajo de 760 px, con botones de 44 px y sin scroll
   horizontal. El original comprime 7 columnas y corta los títulos.
3. **Eventos accesibles y con conflicto explícito.** Los eventos muestran título, hora,
   lugar y un icono además del color; tienen foco visible y área táctil de 44 px. La
   pantalla de detalle detecta choques y los explica con texto (“se cruza con Física II
   de 08:00 a 10:00”), en lugar de depender solo de una pila visual.

## 14. Lo que no se copió

- Nombre, logo, tipografías, iconos, imágenes y colores de Google.
- Pantallas de inicio de sesión, pago o configuración de cuenta.
- Código, hojas de estilo o assets descargados del sitio.
- Datos privados de una cuenta real: solo se usó un calendario público de feriados.

## 15. Conclusión

Google Calendar resuelve muy bien la legibilidad de la semana y la navegación por
fechas, pero su embed no está pensado para pantallas de 375 px y su sistema de eventos
depende demasiado del color y del recorte. La recreación conserva la **experiencia**
(grilla, navegación, agenda, detalle) y cambia la **marca** y los puntos débiles:
responsive, SEO, objetivos táctiles y detección de choques.

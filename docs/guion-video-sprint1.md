# Guion del video · Sprint 1

**Duración objetivo:** 2 minutos.
**Formato:** pantalla completa, voz propia, recreación al lado del original.
**Entrega:** enlace del video en el release `v0.1.0` y en Classroom.

## Antes de grabar

1. Abre Edge y pon el zoom al **100 %** (`Ctrl` + `0`).
2. Abre `docs/img/original-semana.jpeg` en una ventana y `clon/html/index.html` en otra.
3. Acomoda las ventanas **lado a lado**: original a la izquierda, Kairo a la derecha.
4. Prueba el micrófono con Xbox Game Bar: `Win` + `G` → widget **Audio** → micrófono
   activado y medidor que se mueve al hablar. Graba 10 segundos y escúchate.
5. Graba con `Win` + `Alt` + `R`. Para detener, vuelve a pulsar `Win` + `Alt` + `R`.
6. No uses voz artificial: el video debe llevar tu voz explicando el trabajo.

## Guion

| Tiempo | En pantalla | Qué dices |
| --- | --- | --- |
| 0:00–0:10 | Cámara o pantalla con el repositorio; luego las dos ventanas lado a lado. | «Hola, soy Heyder Briceño. Este es el Sprint 1 de mi proyecto **Planificador de Horario Académico**, y esta es la recreación de Kairo.» |
| 0:10–0:30 | Señala con el cursor la captura de Google Calendar, a la izquierda. | «A la izquierda está **Google Calendar**, mi sitio de referencia. Lo estudié con las herramientas del navegador: estructura, colores, tipografía, peticiones de red, estado y Lighthouse. Documenté once hallazgos con capturas en el archivo de ingeniería inversa.» |
| 0:30–0:50 | Pasa a la ventana de Kairo. Recorre la barra lateral y la vista semanal. | «A la derecha está **Kairo**, mi recreación con HTML, CSS y JavaScript puro. Conservé la experiencia de un calendario: barra lateral, vista semanal, navegación y detalle del evento. Pero tiene marca propia, está en español y usa datos ficticios de la UNEFA.» |
| 0:50–1:15 | Haz clic en el aviso de choque y luego en **Revisar choque**. Muestra el detalle del parcial de Cálculo III. | «Primera mejora: en el original los eventos son tarjetas muy pequeñas y recortadas. En Kairo cada bloque muestra materia, hora y aula. Además, el sistema **detecta choques de horario** y los explica: aquí el parcial de Cálculo III se cruza una hora con Física II, el jueves 3 de diciembre.» |
| 1:15–1:30 | Pulsa **Exportar .ics** y muestra la descarga. | «Segunda mejora: puedo **exportar el horario a un archivo .ics**, con la zona horaria de Venezuela, para abrirlo en Google Calendar, Apple Calendar u Outlook.» |
| 1:30–1:45 | Abre las herramientas del navegador (`F12`), activa el modo dispositivo y pon **375 px** de ancho. Baja por la agenda. | «Tercera mejora: **responsive real**. A 375 píxeles la semana se convierte en una agenda vertical, sin desplazamiento horizontal y con botones táctiles de 44 píxeles.» |
| 1:45–1:55 | Vuelve a 1280 px y muestra el informe de Lighthouse en `docs/img/lighthouse-clon.png`. | «En Lighthouse, la recreación obtiene **100 en accesibilidad, 100 en buenas prácticas y 100 en SEO** en las tres pantallas. El original obtenía 80 en SEO.» |
| 1:55–2:00 | Muestra el PRD y el release `v0.1.0`. | «El PRD completo, el modelo de datos y la regla de choques están en la documentación. El código está en la PR 49 y la entrega en el release v0.1.0. Gracias.» |

## Después de grabar

1. Revisa que se escuche la voz y que no haya datos personales reales.
2. Súbelo a YouTube como **No listado** o a Google Drive con acceso por enlace.
3. Pega el enlace en el release:

   ```powershell
   gh release edit v0.1.0 --notes "..." 
   ```

   O edita el release en GitHub y reemplaza `Video: pendiente de grabar` por
   `Video: https://tu-enlace`.

4. Pega en Classroom el enlace del repositorio, el release y el video.

## Enlaces de la entrega

- Repositorio: <https://github.com/heyder2005/Planificador-de-horario-Academico>
- Release: <https://github.com/heyder2005/Planificador-de-horario-Academico/releases/tag/v0.1.0>
- Recreación: `clon/html/index.html`
- PRD: `docs/PRD.md`
- Ingeniería inversa: `docs/ingenieria-inversa.md`
- Lighthouse: `docs/lighthouse-clon.md`

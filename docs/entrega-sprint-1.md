# Entrega del Sprint 1

Esta carpeta reúne todo el material del Sprint 1 dentro del repositorio. No depende de archivos
temporales ni de rutas de la computadora.

## Enlaces de entrega

| Elemento | Enlace |
| --- | --- |
| Repositorio | <https://github.com/heyder2005/Planificador-de-horario-Academico> |
| Release `v0.1.0` | <https://github.com/heyder2005/Planificador-de-horario-Academico/releases/tag/v0.1.0> |
| Pull request principal | <https://github.com/heyder2005/Planificador-de-horario-Academico/pull/49> |
| Aprobación del PRD | <https://github.com/heyder2005/Planificador-de-horario-Academico/issues/50> |
| Video | <https://drive.google.com/file/d/1D8rBRbBdGoIfL6dq2WWbyqg438zb0F5i/view?usp=drive_link> |

## Contenido

| Archivo o carpeta | Qué contiene |
| --- | --- |
| `clon/html/` | Recreación funcional de Kairo: semana, mes y detalle |
| `clon/css/` | Hoja de estilos de la recreación |
| `clon/js/` | Lógica de la recreación |
| `clon/assets/` | Iconos y recursos |
| `docs/PRD.md` | Producto, usuarios, alcance, requisitos y modelo de datos |
| `docs/ingenieria-inversa.md` | Estudio de Google Calendar con 11 hallazgos |
| `docs/lighthouse-clon.md` | Comparación de Lighthouse y comprobaciones |
| `docs/guion-video-sprint1.md` | Guion y lista de comprobación del video |
| `docs/releases/v0.1.0.md` | Copia de las notas del release |
| `docs/qa/` | Scripts reproducibles de las pruebas con Playwright |
| `docs/img/` | Capturas del original, de Kairo y de Lighthouse |

## Cómo revisar la recreación

```powershell
python -m http.server 4173 --directory clon
```

Abre <http://localhost:4173/html/> y prueba:

1. La vista semanal y el aviso de choque del jueves 3 de diciembre.
2. El detalle del parcial de Cálculo III.
3. La exportación `.ics`.
4. La vista mensual y la agenda.
5. El ancho de 375 px en las herramientas del navegador.

## Comprobaciones

- [x] 11 hallazgos con capturas.
- [x] Tres pantallas en HTML, CSS y JavaScript puro.
- [x] Marca Kairo y datos ficticios.
- [x] Responsive a 375 px y 1280 px.
- [x] Detección de choques explicada.
- [x] Exportación `.ics` con `America/Caracas`.
- [x] Lighthouse 100 / 100 / 100.
- [x] Cero errores de consola.
- [x] PR fusionado y `main` en verde.
- [x] Release `v0.1.0` publicado.
- [x] Video de 2 minutos con voz propia.
- [ ] Enlaces publicados en Classroom.

## Video

El video no se guarda en el repositorio porque pesa demasiado. Está publicado en Google Drive con
acceso por enlace: <https://drive.google.com/file/d/1D8rBRbBdGoIfL6dq2WWbyqg438zb0F5i/view?usp=drive_link>.
La misma URL debe pegarse en Classroom.

# PRD · Kairo, planificador de horario académico

> Documento de requisitos del producto (Product Requirements Document).
> Actualizado en el Sprint 1 (historias H0.3 y H1.3) con el estudio de Google Calendar,
> la recreación de tres pantallas y el modelo de datos inicial.

| Campo | Valor |
| --- | --- |
| Alumno | Heyder Yoan Briceño Luna (heyder2005) |
| Proyecto n.º | Por confirmar con el profesor (tablero de GitHub: Project #2) |
| Sitio de referencia | Google Calendar (`calendar.google.com`) |
| Compañero revisor | Por confirmar |
| Reto técnico | Detección de choques de horario + exportación a `.ics` |
| Contexto | Universidad Nacional Experimental Politécnica de la Fuerza Armada (UNEFA), Caracas; hora `America/Caracas` (GMT-4) |
| Versión del documento | Sprint 1 · 30 de noviembre de 2026 |
| URL desplegada | Se completa en el Sprint 5 |

## 1. Resumen

**Kairo** es un planificador de horario académico para estudiantes universitarios venezolanos.
Reúne materias, grupos, aulas y evaluaciones en una sola semana; detecta los choques antes de
inscribir y exporta el horario a Google Calendar, Apple Calendar u Outlook mediante un archivo
`.ics`.

La marca, los colores y la interfaz son propios. Google Calendar se estudió como referencia de
experiencia y arquitectura, no como marca a copiar. El detalle del estudio está en
[`docs/ingenieria-inversa.md`](./ingenieria-inversa.md).

## 2. Problema

Cada semestre el estudiante arma su horario con información dispersa: PDFs de la oferta, capturas
de WhatsApp, hojas de cálculo y el portal de la universidad. Cruza las franjas a mano y descubre los
choques el día de la inscripción, cuando ya no hay cupos. Después, las evaluaciones y entregas
quedan en otro lugar y no siempre llegan al calendario personal.

Consecuencias observadas:

- Se pierden materias por choques detectados tarde.
- Se eligen grupos con huecos innecesarios entre clases.
- Las fechas de parciales y entregas se olvidan o se duplican.
- El horario no se sincroniza con el celular ni con el calendario que el estudiante ya usa.
- Las herramientas existentes están pensadas para escritorio y no para inscribir desde el móvil.

## 3. Usuarios

### 3.1 Usuario principal: estudiante de pregrado

Andrea, 20 años, cursa Ingeniería de Computación en la UNEFA. Planifica el semestre desde el
portátil, pero el día de la inscripción usa el celular. Necesita ver qué grupos se solapan, cambiar
una materia sin romper el resto del horario y llevar las fechas importantes a su calendario.

**Necesidades:** claridad visual, detección inmediata de choques, funcionamiento en el móvil,
exportación sin fricción.

### 3.2 Usuario secundario: delegado o consejero académico

Revisa la oferta, detecta grupos saturados y recomienda alternativas a varios estudiantes.
Necesita comparar grupos y compartir un horario de referencia.

### 3.3 Fuera del usuario objetivo

- Personal administrativo que gestiona matrícula y pagos.
- Estudiantes de otras universidades en el MVP (el modelo es configurable, pero la semilla es UNEFA).

## 4. Objetivos y métricas

| Objetivo | Métrica | Meta |
| --- | --- | --- |
| Armar un horario sin choques | Tiempo hasta tener 3 combinaciones válidas | < 3 minutos |
| Detectar conflictos a tiempo | Choques no advertidos en una inscripción | 0 |
| Llevar el horario al calendario personal | Exportar e importar el `.ics` | < 1 minuto |
| Usar desde el celular | Ancho mínimo soportado sin desplazamiento horizontal | 375 px |
| Calidad de la interfaz | Lighthouse en Accesibilidad, Buenas prácticas y SEO | ≥ 90 cada uno |
| Estabilidad | Errores en consola durante los flujos principales | 0 |

## 5. Alcance del MVP

1. Catálogo de materias, grupos, docentes y franjas del periodo.
2. Inscripción y retiro de grupos en el horario personal.
3. Detección automática de choques entre clases, evaluaciones y entregas.
4. Generación de combinaciones de grupos sin choques para una lista de materias.
5. Vista semanal, mensual y de agenda.
6. Búsqueda y filtros por materia, docente, aula y franja.
7. Exportación del horario a `.ics` compatible con Google Calendar, Apple Calendar y Outlook.
8. Creación y edición de evaluaciones, entregas y eventos personales.
9. Persistencia local del horario durante la sesión de demostración.

### 5.1 Funcionalidades → carpetas de `src/`

| Funcionalidad | Carpeta |
| --- | --- |
| Catálogo de materias y grupos | `src/courses` |
| Inscripción y retiro de grupos | `src/enrollments` |
| Detección de choques | `src/conflicts` |
| Generación de combinaciones | `src/plans` |
| Vistas semanal, mensual y agenda | `src/schedules` |
| Importación y exportación `.ics` | `src/imports` |

Las estructuras de datos y los algoritmos compartidos viven en `src/shared/structures/` y
`src/shared/algorithms/`; según las reglas del repositorio, no se escriben a mano: se usan las
implementaciones del curso.

### 5.2 Fuera de alcance

- Inicio de sesión con el SSO institucional.
- Integración en vivo con el sistema de registro de la universidad.
- Pagos o matrícula.
- Notificaciones push o por correo.
- Aplicación móvil nativa.
- Sincronización bidireccional con Google Calendar (solo exportación en el MVP).
- Recrear el login o el sistema de pagos de Google.

## 6. Requisitos funcionales

| ID | Requisito | Prioridad | Historia |
| --- | --- | --- | --- |
| RF-01 | Registrar materias con código, nombre, créditos y periodo | alta | H2.1 |
| RF-02 | Registrar grupos con docente, cupo, modalidad y franjas | alta | H2.1 |
| RF-03 | Inscribir y retirar grupos del horario del estudiante | alta | H2.2 |
| RF-04 | Detectar choques entre dos grupos que se solapan en día y hora | alta | H2.3 |
| RF-05 | Explicar el choque: materia, día, rango y duración del cruce | alta | H2.3 |
| RF-06 | Generar combinaciones de grupos sin choques para una lista de materias | alta | H2.4 |
| RF-07 | Mostrar el horario en una rejilla semanal con carriles para solapamientos | alta | H2.5 |
| RF-08 | Mostrar el mes con evaluaciones, entregas y feriados | media | H2.5 |
| RF-09 | Ofrecer una agenda vertical usable a 375 px | alta | H2.5 |
| RF-10 | Buscar y filtrar por materia, docente, aula y texto libre | media | H2.6 |
| RF-11 | Crear y editar evaluaciones, entregas y eventos personales | media | H2.7 |
| RF-12 | Exportar el horario a `.ics` con zona horaria de Venezuela | alta | H2.8 |
| RF-13 | Exportar un solo evento desde su pantalla de detalle | media | H2.8 |
| RF-14 | Advertir cuando una evaluación se cruza con una clase | alta | H2.3 |
| RF-15 | Conservar el horario al recargar la página (persistencia local) | media | H2.9 |

### 6.1 Regla de detección de choques

Dos eventos se cruzan si comparten fecha y se cumple:

```text
inicioA < finB  &&  inicioB < finA
```

Los eventos de todo el día se comparan por fecha. Un evento de todo el día no se marca como choque
con una clase, pero sí se muestra en la fila superior de la semana. La comparación usa la zona
`America/Caracas` y excluye el mismo evento comparado consigo mismo.

Un choque nunca se resuelve en silencio: la interfaz lo muestra con texto, color y una acción para
revisar la pantalla de detalle.

### 6.2 Contrato de exportación `.ics`

El archivo debe cumplir RFC 5545 y estas condiciones:

- Cabecera `BEGIN:VCALENDAR`, `VERSION:2.0`, `PRODID:-//Kairo//Planificador Academico//ES`,
  `CALSCALE:GREGORIAN` y `METHOD:PUBLISH`.
- Un `VEVENT` por clase, evaluación o entrega.
- `UID` único y estable, `DTSTAMP` en UTC y `LAST-MODIFIED` cuando se edita.
- Eventos con hora: `DTSTART;TZID=America/Caracas:...` y `DTEND;TZID=America/Caracas:...`.
- Eventos de todo el día: `DTSTART;VALUE=DATE:AAAAMMDD` y `DTEND;VALUE=DATE:` con el día siguiente.
- Texto escapado (`\\`, `;`, `,`, saltos de línea) y líneas plegadas a 75 octetos.
- Fin de línea `CRLF`.
- Nombre de archivo `kairo-horario-AAAAMM.ics`.

Criterio de aceptación: Google Calendar importa el archivo sin errores y muestra las materias en
las fechas y horas correctas de Caracas.

## 7. Flujos principales

### 7.1 Inscribir una materia

1. El estudiante busca la materia por código o nombre.
2. Ve los grupos disponibles con docente, aula y franjas.
3. Selecciona un grupo.
4. Kairo compara las franjas con el horario actual.
5. Si no hay choque, el grupo se agrega y aparece en la semana.
6. Si hay choque, se muestra un banner con el cruce y la opción de revisar el detalle.

### 7.2 Resolver un choque

1. El banner indica las dos materias, el día, el rango y la duración del cruce.
2. El estudiante abre el detalle del evento.
3. Ve la caja de conflicto y las alternativas de esa materia.
4. Cambia de grupo o retira la materia.
5. El banner desaparece cuando ya no quedan choques.

### 7.3 Exportar el horario

1. El estudiante pulsa «Exportar .ics».
2. Kairo genera el archivo con todas las clases y evaluaciones.
3. El navegador descarga `kairo-horario-202612.ics`.
4. El estudiante lo importa en su calendario y verifica un evento de muestra.

## 8. Pantallas de la recreación (Sprint 1)

| Pantalla | Archivo | Propósito |
| --- | --- | --- |
| Semana | [`clon/html/index.html`](../clon/html/index.html) | Ver clases, choques y acciones principales |
| Mes | [`clon/html/listado.html`](../clon/html/listado.html) | Ver evaluaciones, entregas y feriados |
| Detalle | [`clon/html/detalle.html`](../clon/html/detalle.html) | Revisar un choque, editar y exportar un evento |

Capturas de referencia en `docs/img/`: `clon-semana-1280.png`, `clon-semana-375.png`,
`clon-mes-1280.png`, `clon-mes-375.png`, `clon-detalle-1280.png` y `clon-detalle-375.png`.

La recreación usa HTML, CSS y JavaScript puro. No incluye login ni pagos. Los datos son ficticios y
el contexto es la UNEFA, semestre 2026-II.

## 9. Requisitos no funcionales

- **Responsive:** funciona a 375 px y 1280 px sin desplazamiento horizontal.
- **Accesibilidad:** WCAG 2.2 AA; controles de al menos 44 × 44 px, foco visible, navegación por
  teclado y textos alternativos.
- **Calidad:** Lighthouse ≥ 90 en Accesibilidad, Buenas prácticas y SEO.
- **Estabilidad:** 0 errores en consola en los flujos principales.
- **Rendimiento:** primera pintura < 1 s en local; generación de combinaciones < 100 ms con 10.000
  grupos; exportación < 50 ms con 500 eventos.
- **Zona horaria:** se almacena en UTC y se muestra en `America/Caracas` (GMT-4).
- **Privacidad:** la semilla y la demo no usan datos personales reales; el correo del estudiante se
  trata como dato personal.
- **Internacionalización:** interfaz en español de Venezuela; fechas con `Intl` y formato `es-VE`.

## 10. Modelo de datos inicial

Siete tablas. `enrollments` resuelve la relación muchos a muchos entre estudiantes y grupos.
`academic_events` guarda evaluaciones, entregas y eventos personales que no son clases semanales.

```mermaid
erDiagram
  STUDENTS ||--o{ ENROLLMENTS : inscribe
  SECTIONS ||--o{ ENROLLMENTS : recibe
  TERMS ||--o{ COURSES : ofrece
  COURSES ||--|{ SECTIONS : abre
  SECTIONS ||--|{ MEETINGS : tiene
  STUDENTS ||--o{ ACADEMIC_EVENTS : registra
  COURSES ||--o{ ACADEMIC_EVENTS : agrupa

  STUDENTS {
    int id PK
    text full_name
    text email UK
    text institution
    text timezone
    timestamptz created_at
  }
  TERMS {
    int id PK
    text name
    date starts_on
    date ends_on
    text timezone
  }
  COURSES {
    int id PK
    int term_id FK
    text code
    text name
    int credits
    text color
  }
  SECTIONS {
    int id PK
    int course_id FK
    text group_code
    text teacher
    int capacity
    text modality
  }
  MEETINGS {
    int id PK
    int section_id FK
    int weekday
    time starts_at
    time ends_at
    text room
    text kind
  }
  ENROLLMENTS {
    int id PK
    int student_id FK
    int section_id FK
    text status
    timestamptz created_at
  }
  ACADEMIC_EVENTS {
    int id PK
    int student_id FK
    int course_id FK
    text title
    text type
    timestamptz starts_at
    timestamptz ends_at
    boolean all_day
    text location
    text notes
    timestamptz created_at
  }
```

### 10.1 Restricciones

- `courses (term_id, code)` único; `sections (course_id, group_code)` único.
- `enrollments (student_id, section_id)` único.
- `meetings.weekday` entre 1 (lunes) y 7 (domingo); `meetings.ends_at > meetings.starts_at`.
- `academic_events.ends_at > academic_events.starts_at`.
- `enrollments.status` en `inscrito`, `retirado` o `en Espera`.
- Borrado en cascada de `courses → sections → meetings` y de `students → enrollments`.
- `academic_events.course_id` puede ser nulo para eventos personales.
- Índices por `student_id`, `section_id`, `course_id` y rango de fechas.

### 10.2 Decisiones de persistencia

- Las horas de clase se guardan como hora local del campus (`time`) más el día de la semana; no
  necesitan conversión porque son recurring weekly.
- Las evaluaciones se guardan como instantes (`timestamptz`) y se convierten a `America/Caracas`
  al mostrar y al exportar.
- La primera versión usa PostgreSQL con SQL parametrizado a mano y migraciones nuevas, según las
  reglas del repositorio.
- La persistencia local de la demo usa `localStorage`; no sustituye a la base de datos.

## 11. Estudio de referencia y mejoras

El estudio de Google Calendar dejó 11 hallazgos documentados. Para Kairo se corrigieron tres
problemas concretos:

| Problema del original | Decisión en Kairo | Evidencia |
| --- | --- | --- |
| Sin `meta description`; SEO 80 | Metadatos propios y descripción en las tres pantallas; SEO 100 | `hallazgo-10-lighthouse.png`, `lighthouse-clon.json` |
| Rejilla fija de escritorio; a 375 px los eventos quedan recortados | Agenda vertical y tarjetas apiladas a 375 px, sin scroll horizontal | `clon-semana-375.png`, `mobile-semana-*.png` |
| Eventos pequeños que se pisan y no explican el conflicto | Eventos con carriles, banner de choque y detalle con duración del cruce | `clon-semana-1280.png`, `clon-detalle-1280.png` |

Resultados Lighthouse de la recreación: Accesibilidad 100, Buenas prácticas 100 y SEO 100 en las
tres pantallas. El original obtuvo Accesibilidad 100, Buenas prácticas 100 y SEO 80.

## 12. Riesgos y preguntas abiertas

- **Carga de la oferta:** no hay API pública de la UNEFA; el catálogo se llena a mano o por CSV.
  ¿Cuántas materias y grupos entran en la semilla?
- **Explosión combinatoria:** el número de combinaciones crece rápido. Hay que podar por choques
  antes de expandir y limitar el resultado a las mejores 20.
- **Zona horaria:** las clases semanales usan hora local; las evaluaciones usan instantes. Hay que
  probar el cambio de hora en otros países, aunque Venezuela no aplica horario de verano.
- **Datos personales:** el correo es dato personal; la demo no debe usar datos reales.
- **Persistencia:** `localStorage` es suficiente para la demo, pero el MVP necesita PostgreSQL.
- **Importación `.ics`:** queda para una versión posterior; el Sprint 1 solo exporta.
- **Pendientes con el profesor:** número de proyecto, compañero revisor y confirmación del reto
  técnico.

## 13. Criterios de aceptación del Sprint 1

- [x] 11 hallazgos con capturas en `docs/ingenieria-inversa.md`.
- [x] Tres pantallas recreadas en `clon/` con marca propia y datos ficticios.
- [x] Funcionamiento a 375 px y 1280 px sin desbordamiento horizontal.
- [x] Detección de choques visible en la semana y en el detalle.
- [x] Exportación `.ics` con `TZID=America/Caracas`.
- [x] Lighthouse de la recreación con Accesibilidad, Buenas prácticas y SEO en 100.
- [x] Modelo de datos inicial y alcance del MVP en este PRD.
- [ ] Aprobación del PRD en un Issue del repositorio.
- [ ] Release `v0.1.0` con el video de la recreación al lado del original.

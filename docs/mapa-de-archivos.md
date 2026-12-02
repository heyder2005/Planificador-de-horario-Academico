# Mapa de archivos de Kairo

Este documento responde una pregunta concreta: **¿en qué archivo cambio cada cosa?**
Los archivos de código y configuración llevan una ficha al inicio con este formato:

```text
ARCHIVO        ruta exacta
FUNCIÓN        qué hace en el producto
CONTIENE       piezas importantes que encontrarás dentro
ASIGNACIÓN     historia o sprint al que pertenece
EJECUTA        comando, función o momento en que se usa
DÓNDE CAMBIAR  el lugar exacto que debes editar
```

Los JSON y los archivos generados no admiten comentarios; para esos casos usa las tablas de
este documento.

## Producto real: Kairo

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `src/app/web/index.html` | Pantalla semanal del producto | H2.1 / Sprint 2 | Carga `main.ts` y arranca `startScheduleView()` | Textos fijos, estructura, diálogos |
| `src/app/web/main.ts` | Punto de entrada del frontend | H2.1 / Sprint 2 | `startScheduleView()` | Importar otra vista cuando exista |
| `src/app/web/styles.css` | Sistema visual de Kairo | H2.1 / Sprint 2 | Se carga con `<link>` | Colores, rejilla, responsive |
| `src/app/web/favicon.svg` | Icono de la pestaña | H2.1 / Sprint 2 | Lo carga el navegador | Solo recurso visual |
| `src/schedules/schedule.model.ts` | Tipos y reglas del horario | H2.4 / H5.1 | Lo importan demo y vista | Tipos, colores, regla de choque |
| `src/schedules/schedule.demo.ts` | Datos ficticios de la UNEFA | Sprint 2 | Lo recorre la vista | Materias, clases, parciales, fechas |
| `src/schedules/schedule.view.ts` | Render e interacciones de la semana | H2.1 / H5.1 | `startScheduleView()` | Rejilla, búsqueda, diálogos, `.ics` |

### Recorrido de una pantalla

```text
index.html
  └─ main.ts
       └─ schedule.view.ts
            ├─ schedule.demo.ts   (datos mientras no hay API)
            └─ schedule.model.ts  (tipos y reglas)
```

## Servidor y funcionalidades

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `src/app/server.ts` | Arranca Express y PostgreSQL | H2.2 / H5.1 | `npm run dev`, `npm start` | Puerto en `.env`; cierre ordenado |
| `src/app/create-app.ts` | Registra rutas y sirve `dist/web` | H2.1 / H5.1 | Lo llama `server.ts` | Aquí se monta el router de `schedules` |
| `src/shared/config.ts` | Lee `.env` | H2.2 | `loadConfig()` | Variables y validación |
| `src/shared/db.ts` | Pool de PostgreSQL | H2.2 / H5.1 | `createPool()` | `DATABASE_URL`, máximo de conexiones |
| `src/shared/logger.ts` | Logs con modo DEBUG | H2.2 | `logger.info/error/debug` | Formato y filtro de debug |
| `src/shared/http-client.ts` | `fetch` centralizado a `/api` | H2.4 | Lo usan los `*.api.ts` | Manejo de errores HTTP |
| `src/shared/operation-log.ts` | Contrato del log de operaciones | H5.2 / Sprint 5 | Aún lanza «Pendiente» | Implementar `openOperationLog` |

## Plantilla que se reemplaza: `src/tasks`

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `src/tasks/task.model.ts` | Modelo y Zod de tareas | H2.4 | API y frontend | Crear el modelo de tu entidad |
| `src/tasks/task.repository.ts` | SQL parametrizado | H2.1 / H5.1 | `task.routes.ts` | Copiar el patrón a `src/schedules` |
| `src/tasks/task.routes.ts` | Endpoints `/api/tasks` | H5.1 | `create-app.ts` | Crear las rutas de tu entidad |
| `src/tasks/task.api.ts` | Cliente HTTP del frontend | H2.4 | `task.view.ts` | Crear el cliente de tu API |
| `src/tasks/task.view.ts` | Pantalla de ejemplo | H2.1 | `startTaskView()` | Ya no se usa; reemplazar o borrar |

## Base de datos

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `db/migrations/001_init.sql` | Tabla de ejemplo `tasks` | H10.1 / H10.2 | `npm run migrate` | No editar; crear `002_...sql` |
| `db/migrate.ts` | Aplica migraciones en orden | H10.2 | `npm run migrate` | Lógica del ejecutor |
| `db/seed.ts` | 10.000 tareas de prueba | H4.3 / H5.1 | `npm run db:seed` | Tabla y columnas de la semilla |
| `db/init/01-create-test-db.sql` | Crea `app_test` | H0.4 | Primera creación del volumen | Nombre de la base de pruebas |

## Pruebas

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `tests/unit/stack.test.ts` | Ejemplo de pruebas de pila | H3.1 | `npm test` | Modelo para tus pruebas |
| `tests/unit/structures.test.ts` | Pruebas pendientes de E3 | H3.1 / H3.3 / H3.4 | `npm test` | Convertir `it.todo` en `it` |
| `tests/unit/sort.test.ts` | Ordenamiento | H4.1 / H4.2 | `npm test` | Casos de tus algoritmos |
| `tests/unit/architecture.test.ts` | Revisa screaming architecture | H2.1 | `npm test` | No cambiar reglas para saltarlo |
| `tests/integration/tasks.api.test.ts` | CRUD contra PostgreSQL real | H5.1 | `npm run test:integration` | Crear el test de tu API |
| `tests/integration/global-setup.ts` | Prepara base de pruebas | H5.1 / H10.2 | Vitest integration | `TEST_DATABASE_URL` |
| `tests/e2e/schedule.spec.ts` | Navegador: semana, detalle, choque | H5.1 | `npm run test:e2e` | Textos y selectores visibles |

## Configuración, CI y despliegue

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `vite.config.ts` | Dev server y build | H2.3 | `npm run dev:web`, `npm run build` | Puerto 5173, proxy `/api`, `dist/web` |
| `vitest.config.ts` | Proyectos unit e integration | H2.4 / H5.1 | `npm test`, `npm run test:integration` | Carpetas y setup |
| `playwright.config.ts` | E2E con servidor propio | H5.1 | `npm run test:e2e` | Puerto 3100, comando `webServer` |
| `eslint.config.js` | Reglas de estilo | Calidad | `npm run lint` | No desactivar reglas del curso |
| `tsconfig.json` | TypeScript estricto | H2.4 | `npm run typecheck` | `strict`, `include` |
| `Dockerfile` | Imagen de producción | H0.4 / H2.3 | `docker compose --profile full up --build` | Etapa final y archivos copiados |
| `docker-compose.yml` | PostgreSQL, Adminer y app | H0.4 | `docker compose up -d` | Puerto 5433 y variables |
| `docker-entrypoint.sh` | Migra y arranca la API | H0.4 / H5.1 | Inicio del contenedor | Pasos antes del `exec` |
| `.github/workflows/ci.yml` | Lint, tipos, pruebas y build | H0.4 / H2.3 | Push y Pull Request | Jobs y comandos de CI |
| `.github/ISSUE_TEMPLATE/historia.yml` | Plantilla de historia | H0.1 | Crear un issue | Campos de la historia |
| `.github/ISSUE_TEMPLATE/bug.yml` | Plantilla de bug | H0.1 | Crear un issue | Campos del bug |
| `.github/pull_request_template.md` | Plantilla de PR | H0.1 | Abrir un Pull Request | Checklist del PR |

## Scripts

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `scripts/crear-backlog.mjs` | Crea issues y los agrega al Project | H0.1 | `node scripts/crear-backlog.mjs --dry-run` | Solo la lógica de publicación |
| `scripts/backlog.json` | Textos de épicas e historias | H0.1 | Lo lee `crear-backlog.mjs` | Aquí se editan las historias |

## Evidencia del Sprint 1: `clon/`

| Archivo | Función | Asignación | Qué ejecuta | Dónde cambiar |
| --- | --- | --- | --- | --- |
| `clon/html/index.html` | Recreación de la vista semanal | H1.2 | `python -m http.server 4173` | Textos y estructura |
| `clon/html/listado.html` | Recreación de la vista mensual | H1.2 | Igual que la anterior | Textos y estructura |
| `clon/html/detalle.html` | Recreación del detalle de evento | H1.2 | Igual que la anterior | Textos y estructura |
| `clon/css/styles.css` | Sistema visual del clon | H1.2 | Se carga con `<link>` | Colores y responsive |
| `clon/js/main.js` | Datos y render del clon | H1.2 / H1.3 | Se carga con `<script>` | Eventos, choques, `.ics` |
| `clon/assets/favicon.svg` | Icono del clon | H1.2 | Navegador | Solo recurso visual |

`clon/` es evidencia cerrada del Sprint 1: no se reemplaza con el producto nuevo.

## Documentación

| Archivo | Función |
| --- | --- |
| `docs/PRD.md` | Producto, usuarios, requisitos, modelo de datos y criterios |
| `docs/ingenieria-inversa.md` | 11 hallazgos de Google Calendar con capturas |
| `docs/lighthouse-clon.md` | Antes/después de accesibilidad y SEO |
| `docs/entrega-sprint-1.md` | Índice de la entrega del Sprint 1 |
| `docs/guion-video-sprint1.md` | Guion del video de 2 minutos |
| `docs/aprende-a-programar.md` | Ruta de aprendizaje desde la terminal hasta PostgreSQL |
| `docs/cuaderno.md` | Plantilla de notas, errores y autoevaluación |
| `docs/arquitectura.md` | Reglas de screaming architecture |
| `docs/qa/` | Scripts Playwright y sus fichas |
| `README.md` | Entrada al repositorio |
| `AGENTS.md` | Reglas para asistentes de IA |
| `CHANGELOG.md` | Historial de versiones |

## Carpetas reservadas para el estudiante

Estas carpetas **no se tocan con IA** (regla 1 de `AGENTS.md`). Ya traen un comentario que
explica la historia y el concepto; el código lo escribes tú:

| Archivo | Historia | Qué debes implementar |
| --- | --- | --- |
| `src/shared/structures/linked-list.ts` | H3.1 | Lista doblemente enlazada |
| `src/shared/structures/queue.ts` | H3.3 | Cola FIFO o de prioridad |
| `src/shared/structures/hash-table.ts` | H3.4 | Tabla hash con colisiones y rehash |
| `src/shared/structures/stack.ts` | Ejemplo | Pila resuelta como modelo |
| `src/shared/algorithms/sort.ts` | H4.1 | `mergeSort` y `quickSort` |
| `src/shared/algorithms/search.ts` | H4.2 | Búsqueda binaria |
| `src/shared/algorithms/benchmark.ts` | H4.3 | Benchmark de los algoritmos |

## Archivos sin comentarios (a propósito)

| Archivo | Motivo |
| --- | --- |
| `package.json` | JSON estándar: no admite comentarios. Los scripts están en este mapa. |
| `package-lock.json` | Lo genera npm; no se edita a mano. |
| `dist/` | Build generado por Vite; se reconstruye con `npm run build`. |
| `docs/img/*.json` y `*.html` | Informes de Lighthouse generados; no se editan. |
| `.env` | Secretos locales; está en `.gitignore` y no se sube. |

## Regla rápida para saber dónde cambiar

1. Si es **texto o estructura visual**, abre `src/app/web/index.html`.
2. Si es **comportamiento de la semana** (fechas, choques, búsqueda, `.ics`), abre
   `src/schedules/schedule.view.ts`.
3. Si son **datos de prueba**, abre `src/schedules/schedule.demo.ts`.
4. Si es **una tabla o una consulta**, abre `src/schedules/` (cuando exista) o el
   repositorio de `src/tasks/` como modelo.
5. Si es **color, espacio o móvil**, abre `src/app/web/styles.css`.
6. Si es **arranque, puerto o Docker**, abre `server.ts`, `.env` o `docker-compose.yml`.
7. Si es **una prueba**, abre el archivo correspondiente en `tests/`.

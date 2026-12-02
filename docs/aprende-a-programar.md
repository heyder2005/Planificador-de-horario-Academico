# Aprende a programar con Kairo

**Documento de estudio para Heyder Briceño**
Proyecto: Planificador de Horario Académico · UNEFA
Versión: 1 · diciembre de 2026

---

## Para qué existe este documento

Este no es un libro para leer de corrido. Es una **ruta de aprendizaje** construida sobre tu
propio proyecto: Kairo, el planificador de horario académico.

Al terminarlo deberías poder:

- explicar qué hace cada parte de tu aplicación;
- leer un archivo de código y saber por dónde empieza;
- modificar una pantalla sin romper las demás;
- crear una API, una tabla y una prueba;
- usar Git y GitHub sin miedo;
- defender tu proyecto en una exposición;
- detectar por tu cuenta qué te falta aprender.

No vas a aprender *toda* la programación en un documento. Eso no existe. Vas a aprender lo que
necesitas para **entender, construir, probar y defender este producto**, y vas a quedarte con un
método para seguir creciendo.

> **Regla de oro:** si no puedes explicarlo con tus palabras, todavía no lo sabes.

---

## Cómo estudiar este documento

### Método de 60 minutos

| Tiempo | Qué haces |
| --- | --- |
| 10 min | Lees un módulo completo, sin tocar el teclado |
| 10 min | Vuelves a leer el código y lo explicas en voz alta |
| 30 min | Haces el laboratorio |
| 10 min | Escribes en tu cuaderno qué aprendiste y qué no entendiste |

### Tres preguntas después de cada módulo

1. **¿Qué entra?** ¿Qué datos o acciones recibe esta parte?
2. **¿Qué procesa?** ¿Qué decisiones, cálculos o transformaciones hace?
3. **¿Qué sale?** ¿Qué muestra, guarda o devuelve?

### Cuaderno de errores

Crea un archivo `docs/cuaderno.md` y, cada vez que algo falle, escribe:

```text
Fecha:
Error exacto:
Qué intentaba hacer:
Qué creía que pasaría:
Qué pasó realmente:
Cómo lo arreglé:
Qué aprendí:
```

Los programadores buenos no son los que nunca se equivocan. Son los que **no repiten el mismo error**.

### La regla de la IA

Puedes usar IA para explicar, revisar y proponer. No la uses para copiar sin entender.

Mal uso:

> “Hazme el proyecto.”

Buen uso:

> “Explícame esta función línea por línea. Luego hazme tres preguntas para comprobar si entendí.”

---

# 0. El mapa del proyecto

## 0.1. Las cinco capas

Tu proyecto tiene cinco capas. Al principio parecen archivos sueltos; en realidad son un sistema.

```text
Navegador
  HTML  → estructura
  CSS   → apariencia
  TypeScript → lógica de la pantalla
        ↓
Vite
  sirve la web en desarrollo y la empaqueta para producción
        ↓
API
  Express recibe peticiones HTTP y responde JSON
        ↓
PostgreSQL
  guarda los datos de forma permanente
        ↓
Pruebas y GitHub Actions
  comprueban que todo siga funcionando
```

## 0.2. El recorrido de la pantalla

Cuando abres `http://localhost:5173/`, ocurre esto:

```text
index.html
  carga main.ts
    llama startScheduleView()
      lee DEMO_EVENTS
        crea elementos HTML
          los inserta en #weekView
```

Archivos clave:

| Archivo | Función |
| --- | --- |
| `src/app/web/index.html` | Estructura de la pantalla y punto de entrada |
| `src/app/web/styles.css` | Colores, tamaños, rejilla y diseño móvil |
| `src/app/web/main.ts` | Arranca la vista |
| `src/schedules/schedule.model.ts` | Define qué es un evento |
| `src/schedules/schedule.demo.ts` | Datos ficticios para probar |
| `src/schedules/schedule.view.ts` | Pinta la semana y maneja interacciones |
| `src/app/server.ts` | Arranca la API |
| `src/app/create-app.ts` | Conecta rutas, errores y frontend |
| `src/tasks/*` | Funcionalidad de ejemplo de la plantilla |
| `db/migrations/*.sql` | Cambios a la base de datos |
| `tests/*` | Pruebas automáticas |

## 0.3. Lo que todavía no está conectado

Sé honesto al defender el proyecto:

- La pantalla usa `DEMO_EVENTS`, no la base de datos.
- La API tiene `/api/health` y `/api/tasks`, pero todavía no tiene `/api/schedules`.
- La tabla `tasks` es de ejemplo; el modelo de horarios todavía vive en TypeScript.
- El siguiente paso grande es **conectar la pantalla con PostgreSQL**.

Eso no es un defecto: es el orden normal de un proyecto. Primero se entiende el problema, luego se
diseña la pantalla, después se conecta la persistencia.

---

# 1. Ruta de 8 semanas

No estudies todo a la vez. Esta es una ruta realista para acompañar el curso.

| Semana | Tema | Resultado |
| --- | --- | --- |
| 1 | Terminal, HTML y CSS | Puedes explicar y modificar la pantalla |
| 2 | JavaScript básico | Puedes escribir funciones y recorrer arrays |
| 3 | TypeScript y DOM | Puedes crear elementos y escuchar eventos |
| 4 | Estado, fechas y choques | Puedes implementar la lógica del horario |
| 5 | HTTP, `fetch` y Express | Puedes crear un endpoint y consumirlo |
| 6 | PostgreSQL y SQL | Puedes crear tablas y hacer consultas |
| 7 | Pruebas, Git y GitHub | Puedes cerrar una historia con PR y CI verde |
| 8 | Proyecto final y defensa | Puedes construir y explicar una funcionalidad completa |

Cada semana tiene un laboratorio. No avances si no puedes explicar el anterior.

---

# 2. La terminal: tu primera herramienta

## 2.1. Qué es

La terminal es una forma de dar órdenes escribiendo en lugar de hacer clic. No es magia: cada
comando es un programa que recibe instrucciones.

```powershell
cd "C:\Users\LENOVO\Downloads\Planificador-de-horario-Academico"
```

`cd` significa *change directory*: cambiar de carpeta.

```powershell
pwd
```

Muestra en qué carpeta estás. En PowerShell también sirve `Get-Location`.

```powershell
ls
```

Lista archivos. En PowerShell también sirve `Get-ChildItem` o `dir`.

```powershell
code .
```

Abre la carpeta actual en VS Code. El punto `.` significa “aquí”.

## 2.2. Node, npm y npx

| Comando | Qué es |
| --- | --- |
| `node` | Ejecuta JavaScript fuera del navegador |
| `npm` | Administra paquetes y ejecuta scripts |
| `npx` | Ejecuta un paquete sin instalarlo globalmente |
| `npm install` | Instala las dependencias del `package.json` |
| `npm run <script>` | Ejecuta un script definido en `package.json` |

Cuando escribes:

```powershell
npm run dev:web
```

npm busca en `package.json`:

```json
"dev:web": "vite"
```

y ejecuta `vite`.

## 2.3. Los comandos de este proyecto

| Comando | Qué hace | Cuándo usarlo |
| --- | --- | --- |
| `npm run dev` | Arranca API y web juntas | Mientras programas |
| `npm run dev:web` | Arranca solo la web | Para ver la pantalla |
| `npm run dev:api` | Arranca solo la API | Para probar endpoints |
| `npm run check` | Lint, tipos y pruebas unitarias | Antes de cada commit |
| `npm test` | Solo pruebas unitarias | Mientras escribes lógica |
| `npm run test:integration` | API contra PostgreSQL real | Al tocar SQL o rutas |
| `npm run test:e2e` | Navegador automático con Playwright | Antes de cerrar un sprint |
| `npm run build` | Genera `dist/web` para producción | Antes de publicar |
| `npm run migrate` | Aplica migraciones pendientes | Al cambiar la base |
| `npm run seed` | Carga datos de prueba | Después de migrar |
| `npm start` | Arranca en modo producción | Para probar el build |

## 2.4. Laboratorio 1

1. Abre la terminal en la carpeta del proyecto.
2. Ejecuta `npm run dev:web`.
3. Abre `http://localhost:5173/`.
4. Mira la terminal: Vite dice en qué puerto está y si hubo errores.
5. Detén el servidor con `Ctrl+C`.
6. Ejecuta `npm run check` y lee la salida completa.
7. Escribe en tu cuaderno qué significan `lint`, `typecheck` y `test`.

**Comprueba:** ¿puedes explicar la diferencia entre `npm run dev` y `npm run build`?

---

# 3. HTML: la estructura

## 3.1. La idea

HTML describe **qué es cada cosa**: un título, un párrafo, un botón, un formulario. No describe
colores ni lógica.

```html
<h1>Tu semana, sin choques.</h1>
<p>Organiza tus materias y detecta choques antes de inscribirte.</p>
<button type="button">Nuevo evento</button>
```

- `<h1>` es una etiqueta de apertura.
- `</h1>` es la etiqueta de cierre.
- El texto de en medio es el contenido.
- `type="button"` es un atributo.

## 3.2. Un hueco para la lógica

En tu `index.html` existe esta línea:

```html
<div class="week-view" id="weekView" aria-label="Horario semanal"></div>
```

Está vacío. TypeScript lo llenará después.

- `class="week-view"` sirve para CSS.
- `id="weekView"` sirve para que JavaScript lo encuentre.
- `aria-label` ayuda a lectores de pantalla.

**Diferencia clave:**

- `class` puede repetirse muchas veces.
- `id` debe ser único en la página.

## 3.3. Un formulario real

```html
<label class="field">
  Título
  <input name="title" type="text" maxlength="80" required autocomplete="off" />
</label>
```

- `<label>` asocia el texto con el campo.
- `name="title"` es el nombre que usa el formulario al enviar.
- `maxlength="80"` limita a 80 caracteres.
- `required` obliga a completarlo.
- `autocomplete="off"` evita sugerencias del navegador.

## 3.4. HTML semántico

No uses `<div>` para todo. Tu proyecto ya usa:

```html
<header>, <main>, <section>, <article>, <nav>, <button>, <dialog>, <form>
```

Ventajas:

- mejor accesibilidad;
- mejor posicionamiento en buscadores;
- código más fácil de leer.

## 3.5. Laboratorio 2

1. Abre `src/app/web/index.html`.
2. Cambia el `<h1>` por otro texto.
3. Guarda y mira el navegador.
4. Agrega un párrafo nuevo debajo del `<h1>`.
5. Inspecciona el elemento con clic derecho → **Inspeccionar**.

**Comprueba:** ¿qué diferencia hay entre cambiar el HTML y cambiar el CSS?

**Error común:** olvidar cerrar una etiqueta. Si la página se ve rara, revisa primero las etiquetas.

---

# 4. CSS: la apariencia

## 4.1. La idea

CSS responde a: ¿cómo se ve? ¿dónde se coloca? ¿cómo se adapta a un celular?

```css
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: 'Segoe UI', system-ui, sans-serif;
}
```

- `body` es el selector.
- `{ ... }` es el bloque de reglas.
- `margin: 0` es una declaración: propiedad y valor.

## 4.2. Variables

```css
:root {
  --bg: #f4f6fb;
  --brand: #4f46e5;
  --ink: #101828;
  --radius: 16px;
}
```

`:root` representa el documento completo. Las variables empiezan con `--`.

Luego se usan así:

```css
button {
  background: var(--brand);
  border-radius: var(--radius);
}
```

Si cambias `--brand` una vez, cambian todos los botones que la usan. Eso es **mantenibilidad**.

## 4.3. El modelo de caja

Todo elemento visible es una caja con cuatro capas:

```text
contenido → padding → border → margin
```

```css
.card {
  width: 300px;
  padding: 16px;
  border: 1px solid #ddd;
  margin: 24px;
}
```

`box-sizing: border-box` hace que el ancho incluya padding y borde. Tu proyecto lo aplica a todos
los elementos:

```css
* {
  box-sizing: border-box;
}
```

## 4.4. Flex y Grid

- **Flexbox**: organiza en una dirección (fila o columna).
- **Grid**: organiza en filas y columnas.

La semana es una rejilla: una columna para las horas y siete para los días.

```css
.week-head,
.week-body {
  display: grid;
  grid-template-columns: 56px repeat(7, minmax(86px, 1fr));
}
```

`repeat(7, ...)` crea siete columnas iguales. `minmax(86px, 1fr)` dice: mínimo 86 px, máximo el
espacio disponible.

## 4.5. Posiciones absolutas

Cada evento se coloca dentro de su columna con:

```css
.event {
  position: absolute;
  top: var(--top);
  height: var(--height);
  left: calc(var(--lane) * (100% / var(--lanes)));
  width: calc(100% / var(--lanes));
}
```

TypeScript calcula `--top`, `--height`, `--lane` y `--lanes`; CSS los usa. Esa es la conexión entre
lógica y diseño.

## 4.6. Responsive

```css
@media (max-width: 900px) {
  /* ocultar rejilla y mostrar agenda vertical */
}
```

`@media` aplica reglas solo cuando se cumple una condición. Tu proyecto:

- a 900 px oculta la barra lateral y la rejilla;
- muestra la agenda móvil;
- a 375 px no debe haber desplazamiento horizontal.

## 4.7. Laboratorio 3

1. Abre `styles.css`.
2. Cambia `--brand` por `#0f766e`.
3. Guarda y observa qué elementos cambian.
4. Cambia `--hour` de `56px` a `70px`.
5. Abre la vista semanal y mira cómo se estiran las horas.

**Comprueba:** ¿por qué es mejor cambiar una variable que cambiar diez botones uno por uno?

---

# 5. JavaScript: la lógica

## 5.1. Valores y variables

```js
const name = 'Kairo';   // texto (string)
let count = 5;          // número
const active = true;    // booleano
const nothing = null;   // ausencia intencional
let pending;            // undefined: aún no tiene valor
```

- `const` no permite reasignar la variable.
- `let` sí permite cambiarla.
- Usa `const` por defecto; `let` solo cuando el valor cambia.

```js
const course = 'Cálculo III';
// course = 'Física II'; // Error: no se puede reasignar una constante
```

## 5.2. Operadores

```js
5 + 3        // 8
10 - 4       // 6
3 * 4        // 12
10 / 2       // 5
10 % 3       // 1 (resto)
2 ** 3       // 8 (potencia)

5 > 3        // true
5 === 5      // true (igualdad estricta)
5 == '5'     // true (evítalo: compara convirtiendo tipos)
5 !== 3      // true

true && false // false (y)
true || false // true  (o)
!true         // false (no)
```

**Regla:** usa siempre `===` y `!==`.

## 5.3. Condiciones

```js
const minutes = 90;

if (minutes > 60) {
  console.log('Dura más de una hora');
} else if (minutes === 60) {
  console.log('Dura una hora');
} else {
  console.log('Dura menos de una hora');
}
```

`console.log` imprime en la consola del navegador o de la terminal. Es tu primera herramienta de
diagnóstico.

## 5.4. Funciones

Una función es un bloque reutilizable:

```js
function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
```

- `function` declara la función.
- `time` es el **parámetro**.
- `return` devuelve el resultado.
- `toMinutes('07:30')` devuelve `450`.

También existe la forma flecha:

```js
const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};
```

En tu proyecto se usa esta forma para callbacks:

```ts
button.addEventListener('click', () => openDetail(instance));
```

La función flecha se ejecuta **cuando ocurre el clic**, no en el momento de registrarla.

## 5.5. Arrays

```js
const courses = ['Cálculo', 'Física', 'Programación'];

courses.length          // 3
courses[0]              // 'Cálculo'
courses.push('Inglés')  // agrega al final
```

Métodos importantes:

```js
const numbers = [1, 2, 3, 4];

numbers.map((n) => n * 2);       // [2, 4, 6, 8]
numbers.filter((n) => n > 2);    // [3, 4]
numbers.find((n) => n === 3);    // 3
numbers.some((n) => n > 3);      // true
numbers.every((n) => n > 0);     // true
numbers.reduce((sum, n) => sum + n, 0); // 10
```

- `map`: transforma cada elemento.
- `filter`: deja pasar algunos.
- `find`: devuelve el primero que cumple.
- `some`: ¿alguno cumple?
- `every`: ¿todos cumplen?
- `reduce`: convierte todo en un solo valor.

En tu proyecto:

```ts
const activeCourses = COURSES.filter((course) => courseNames.has(course.name));
statCredits.textContent = String(
  activeCourses.reduce((total, course) => total + course.credits, 0),
);
```

Eso significa: “de las materias activas, suma los créditos”.

## 5.6. Objetos

```js
const event = {
  title: 'Cálculo III',
  start: '07:00',
  end: '09:00',
};
```

Acceso:

```js
event.title       // 'Cálculo III'
event['start']    // '07:00'
```

Desestructuración:

```js
const { title, start } = event;
```

Spread:

```js
const copy = { ...event, room: 'Aula 302' };
```

`...` copia las propiedades y luego agrega o reemplaza.

## 5.7. Bucles

```js
for (let i = 0; i < 3; i += 1) {
  console.log(i); // 0, 1, 2
}

for (const course of courses) {
  console.log(course);
}
```

En la detección de choques se usan dos bucles anidados:

```ts
for (let first = 0; first < instances.length; first += 1) {
  for (let second = first + 1; second < instances.length; second += 1) {
    // comparar instances[first] con instances[second]
  }
}
```

`second = first + 1` evita comparar un evento consigo mismo y evita repetir parejas.

## 5.8. Laboratorio 4

Escribe en la consola del navegador:

```js
function toMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

toMinutes('07:30'); // 450
toMinutes('21:00'); // 1260
```

Luego responde:

- ¿Qué devuelve `'07:30'.split(':')`?
- ¿Qué hace `.map(Number)`?
- ¿Por qué `hours * 60 + minutes`?

**Error común:** confundir `=` (asignar) con `===` (comparar).

---

# 6. TypeScript: tipos que te protegen

## 6.1. Qué es

TypeScript es JavaScript con tipos. El navegador no ejecuta TypeScript: Vite lo transforma a
JavaScript. Los tipos desaparecen al ejecutar, pero te avisan antes.

```ts
let title: string = 'Kairo';
let credits: number = 15;
let active: boolean = true;
```

Si escribes:

```ts
let credits: number = 'quince';
```

TypeScript marca error antes de que la app falle.

## 6.2. Uniones

```ts
export type EventKind = 'class' | 'exam' | 'delivery' | 'study';
```

Solo esos cuatro valores son válidos.

```ts
const kind: EventKind = 'exam';    // correcto
const bad: EventKind = 'examen';   // error
```

Esto evita errores tontos y hace que el editor te autocomplete.

## 6.3. Tipos de objeto

```ts
export type ScheduleEvent = {
  id: string;
  title: string;
  course: string;
  kind: EventKind;
  day: number;
  start: string;
  end: string;
  room: string;
  teacher: string;
  color: EventColor;
  date?: string;
};
```

`date?` significa **opcional**. Puede existir o no.

## 6.4. Arrays y `Record`

```ts
const events: ScheduleEvent[] = [];
```

Un array de eventos.

```ts
export type EventKindLabel = Record<EventKind, string>;
```

`Record` significa “un objeto con una clave por cada valor de `EventKind`”.

```ts
export const EVENT_KIND_LABEL: EventKindLabel = {
  class: 'Clase',
  exam: 'Evaluación',
  delivery: 'Entrega',
  study: 'Estudio',
};
```

Si olvidas una clave, TypeScript te avisa.

## 6.5. Genéricos

```ts
function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No existe el elemento #${id}`);
  return element as T;
}
```

- `<T>` es un tipo que se decide al llamar.
- `T extends HTMLElement` exige que sea un elemento HTML.
- `byId<HTMLDivElement>('weekView')` devuelve un `div`.

El `as T` es una afirmación: “confía en mí, es de este tipo”. Úsalo solo cuando estés seguro.

## 6.6. Laboratorio 5

1. Abre `schedule.model.ts`.
2. Agrega `section?: string;` a `ScheduleEvent`.
3. Ejecuta `npm run typecheck`.
4. Observa que no falla, porque es opcional.
5. Ahora cambia `day: number` por `day: string`.
6. Ejecuta de nuevo y lee los errores.

**Comprueba:** ¿en qué archivo aparecen los errores y por qué?

---

# 7. El DOM: convertir datos en pantalla

## 7.1. Qué es el DOM

El navegador convierte el HTML en un árbol de objetos: el **Document Object Model**.

```text
document
  └── html
      ├── head
      └── body
          └── div#weekView
```

JavaScript puede leer y modificar ese árbol.

## 7.2. Buscar elementos

```ts
const weekView = document.getElementById('weekView');
const search = document.querySelector<HTMLInputElement>('#search');
```

- `getElementById` busca por `id`.
- `querySelector` busca con un selector CSS.

Si no existe, `getElementById` devuelve `null`. Por eso tu helper lanza un error claro:

```ts
if (!element) throw new Error(`No existe el elemento #${id}`);
```

## 7.3. Crear elementos

```ts
const button = document.createElement('button');
button.type = 'button';
button.className = 'event';
button.textContent = 'Cálculo III';
```

- `createElement` crea el nodo.
- `className` asigna clases.
- `textContent` escribe texto seguro.

Luego se inserta:

```ts
column.append(button);
```

## 7.4. `textContent` vs `innerHTML`

```ts
element.textContent = '<strong>Hola</strong>';
// Muestra el texto literal: <strong>Hola</strong>

element.innerHTML = '<strong>Hola</strong>';
// Crea un elemento strong real
```

`innerHTML` interpreta HTML. Si el contenido viene del usuario, puede ser peligroso. Tu proyecto
usa `escapeHTML` cuando mezcla datos en plantillas:

```ts
button.innerHTML = `
  <span class="event-time">${escapeHTML(formatRange(event.start, event.end))}</span>
  <strong>${escapeHTML(event.title)}</strong>
`;
```

## 7.5. Escuchar eventos

```ts
button.addEventListener('click', () => openDetail(instance));
```

Se lee: “cuando hagan clic en este botón, llama a `openDetail` con este evento”.

El callback no se ejecuta ahora; se ejecuta después.

## 7.6. Leer el código real

```ts
function renderWeek(weekStart: Date, instances: PlacedEvent[], conflictIds: Set<string>): void {
  weekView.replaceChildren();
  const days = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));
  const todayKey = formatDateKey(new Date());

  const head = document.createElement('div');
  head.className = 'week-head';
  // ...
}
```

Paso a paso:

1. `replaceChildren()` borra lo anterior.
2. `days` crea siete fechas.
3. `todayKey` guarda la fecha de hoy.
4. `head` crea la cabecera.
5. Después se crean días, horas y columnas.
6. Al final, `weekView.append(head, body)` inserta todo.

**Patrón:** borrar → construir → insertar.

## 7.7. Laboratorio 6

En la consola del navegador:

```js
const box = document.getElementById('weekView');
const p = document.createElement('p');
p.textContent = 'Hola desde JavaScript';
p.style.color = 'tomato';
box.append(p);
```

Luego:

1. Recarga la página: desaparece.
2. Explica por qué.
3. Ahora agrega el mismo código dentro de `renderWeek` y observa que se vuelve a crear.

**Comprueba:** ¿qué diferencia hay entre `append` y `replaceChildren`?

---

# 8. Estado y render: la idea más importante

## 8.1. Qué es el estado

El estado son los datos que cambian mientras la app está abierta:

```ts
let events: ScheduleEvent[] = [...DEMO_EVENTS];
let weekOffset = 0;
let searchTerm = '';
let currentConflicts: Conflict[] = [];
```

- `events`: todos los eventos.
- `weekOffset`: cuántas semanas te moviste.
- `searchTerm`: qué escribiste en el buscador.
- `currentConflicts`: choques calculados.

## 8.2. El ciclo

```text
usuario hace algo
  → cambia el estado
    → se vuelve a renderizar
      → la pantalla refleja el estado
```

Ejemplo:

```ts
search.addEventListener('input', () => {
  searchTerm = search.value;
  render();
});
```

No se modifica el HTML a mano por cada letra. Se cambia `searchTerm` y se vuelve a pintar.

## 8.3. La función `render`

```ts
function render(): void {
  const weekStart = currentWeekStart();
  allInstances = instancesForWeek(weekStart, events);
  visibleInstances = allInstances.filter((instance) => matchesQuery(instance, searchTerm));
  currentConflicts = conflictsFor(allInstances);
  // ...
  renderWeek(weekStart, visibleInstances, conflictIds);
  renderMobile(weekStart, visibleInstances, conflictIds);
  renderSummary(allInstances, currentConflicts);
}
```

Se lee:

1. Calcula el lunes de la semana visible.
2. Convierte eventos en instancias con fecha.
3. Filtra por búsqueda.
4. Calcula choques.
5. Pinta semana, agenda móvil y resumen.

**Una sola fuente de verdad.** Si algo está mal en pantalla, revisa el estado y luego el render.

## 8.4. Por qué `[...DEMO_EVENTS]`

```ts
let events: ScheduleEvent[] = [...DEMO_EVENTS];
```

`...` crea una copia superficial. Así, al agregar un evento nuevo, no modificas la constante
original de la demo.

## 8.5. `Set` para no repetir

```ts
const conflictIds = new Set(
  currentConflicts.flatMap((conflict) => [instanceKey(conflict.first), instanceKey(conflict.second)]),
);
```

Un `Set` guarda valores únicos. Sirve para preguntar rápido:

```ts
conflictIds.has(instanceKey(instance))
```

## 8.6. Laboratorio 7

Agrega un filtro por tipo de evento:

1. Crea una variable `kindFilter = 'all'`.
2. Agrega un `<select>` en el HTML con opciones: todos, clase, evaluación, entrega, estudio.
3. Escucha el evento `change`.
4. En `render`, filtra `visibleInstances` por `kind`.
5. Llama a `render()`.

No copies una solución de internet. Intenta escribirlo. Si falla, lee el error.

---

# 9. Fechas y choques: la lógica del producto

## 9.1. El problema

Un choque existe cuando dos eventos del mismo día se solapan en el tiempo.

```text
Cálculo III:  07:00 ─────── 09:00
Física II:          08:00 ─────── 10:00
Solape:             08:00 ─ 09:00  → 60 minutos
```

## 9.2. Convertir horas a minutos

```ts
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}
```

`'07:30'` → `['07', '30']` → `[7, 30]` → `7 * 60 + 30` → `450`.

¿Por qué no restar strings? Porque `'09:00' - '08:00'` no significa nada útil. Los números sí se
pueden comparar.

## 9.3. La regla de solapamiento

```ts
const overlap = Math.min(a.end, b.end) - Math.max(a.start, b.start);
if (overlap > 0) {
  // hay choque
}
```

- `Math.max(a.start, b.start)`: cuándo empieza el solape.
- `Math.min(a.end, b.end)`: cuándo termina.
- Si el resultado es mayor que cero, hay choque.

Casos:

| A | B | Resultado |
| --- | --- | --- |
| 07:00–09:00 | 08:00–10:00 | 60 min |
| 07:00–09:00 | 09:00–11:00 | 0 min (no hay choque) |
| 07:00–09:00 | 10:00–12:00 | negativo (no hay choque) |

## 9.4. El código completo

```ts
function conflictsFor(instances: PlacedEvent[]): Conflict[] {
  const conflicts: Conflict[] = [];
  for (let first = 0; first < instances.length; first += 1) {
    for (let second = first + 1; second < instances.length; second += 1) {
      const a = instances[first];
      const b = instances[second];
      if (!a || !b || a.dateKey !== b.dateKey) continue;
      const overlap = Math.min(a.end, b.end) - Math.max(a.start, b.start);
      if (overlap > 0) conflicts.push({ first: a, second: b, minutes: overlap });
    }
  }
  return conflicts;
}
```

- `continue` salta a la siguiente pareja si no es el mismo día.
- `push` agrega un choque a la lista.
- Complejidad: O(n²), porque compara cada pareja. Para 40 eventos semanales es perfecto.

## 9.5. Fechas: trampas

```ts
new Date(2026, 10, 30);
```

El mes `10` es **noviembre**, porque enero es `0`.

```ts
const day = date.getDay();
```

`getDay()` devuelve domingo = 0, lunes = 1. Tu proyecto usa lunes = 0. Por eso:

```ts
(date.getDay() + 6) % 7
```

- lunes: `(1 + 6) % 7 = 0`
- domingo: `(0 + 6) % 7 = 6`

## 9.6. Zona horaria

Venezuela usa `America/Caracas`, GMT-4, sin horario de verano. El proyecto lo declara en el `.ics`:

```text
BEGIN:VTIMEZONE
TZID:America/Caracas
TZOFFSETFROM:-0400
TZOFFSETTO:-0400
END:VTIMEZONE
```

Nunca supongas que todos los usuarios están en la misma zona horaria.

## 9.7. Laboratorio 8

Escribe una función `hasConflict(a, b)` que devuelva `true` o `false`.

Casos de prueba:

```ts
hasConflict({ start: '07:00', end: '09:00' }, { start: '08:00', end: '10:00' }); // true
hasConflict({ start: '07:00', end: '09:00' }, { start: '09:00', end: '11:00' }); // false
hasConflict({ start: '10:00', end: '12:00' }, { start: '07:00', end: '09:00' }); // false
```

Luego responde: ¿por qué `overlap > 0` y no `overlap >= 0`?

---

# 10. Módulos y arquitectura

## 10.1. `import` y `export`

```ts
// schedule.demo.ts
export const DEMO_EVENTS: ScheduleEvent[] = [ ... ];

// schedule.view.ts
import { DEMO_EVENTS } from './schedule.demo.ts';
```

- `export` hace que algo esté disponible fuera del archivo.
- `import` lo trae.
- `./` significa “en esta misma carpeta”.
- `../` significa “sube una carpeta”.

## 10.2. Por qué `main.ts` es tan corto

```ts
import { startScheduleView } from '../../schedules/schedule.view.ts';

startScheduleView();
```

Porque su responsabilidad es **arrancar**, no implementar. Eso se llama separación de
responsabilidades.

## 10.3. Screaming architecture

Las carpetas gritan qué hace el producto:

```text
src/
  schedules/     ← horarios
  tasks/         ← ejemplo de la plantilla
  shared/        ← utilidades comunes
  app/           ← arranque y servidor
```

No se organiza por tipo (`controllers/`, `models/`) sino por **funcionalidad**.

Reglas de dependencia:

- `schedules` puede usar `shared`.
- `shared` no debe importar `schedules`.
- `schedules` no debe importar `app`.
- `app` puede importar funcionalidades para conectarlas.

## 10.4. Modelo, datos y vista

| Archivo | Responsabilidad |
| --- | --- |
| `schedule.model.ts` | Qué es un evento |
| `schedule.demo.ts` | Datos de prueba |
| `schedule.view.ts` | Cómo se muestra y se interactúa |

Cuando llegue la API, aparecerá `schedule.api.ts` para traer datos. La vista no debería saber si
los datos vienen de una demo o de PostgreSQL.

## 10.5. Laboratorio 9

Dibuja en papel:

```text
index.html → main.ts → schedule.view.ts → schedule.demo.ts
                              ↓
                       schedule.model.ts
```

Marca con una flecha quién importa a quién. Luego comprueba si `shared` importa alguna
funcionalidad. No debería.

---

# 11. HTTP, `fetch` y asincronía

## 11.1. Cliente y servidor

```text
Navegador (cliente)  --- petición HTTP --->  Express (servidor)
                     <--- respuesta JSON ---
```

Una petición tiene:

- método: `GET`, `POST`, `PUT`, `DELETE`;
- ruta: `/api/tasks`;
- cabeceras: tipo de contenido, autorización;
- cuerpo: datos, normalmente JSON.

Una respuesta tiene:

- código de estado: `200`, `201`, `400`, `404`, `500`;
- cabeceras;
- cuerpo.

## 11.2. Códigos que debes conocer

| Código | Significado |
| --- | --- |
| `200` | OK |
| `201` | Creado |
| `204` | Sin contenido |
| `400` | Datos inválidos |
| `401` | No autenticado |
| `403` | Sin permiso |
| `404` | No encontrado |
| `500` | Error del servidor |

## 11.3. `fetch`

```ts
async function loadEvents() {
  try {
    const response = await fetch('/api/schedules');
    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('No se pudo cargar el horario', error);
    return [];
  }
}
```

- `async` convierte la función en asíncrona.
- `await` espera el resultado sin bloquear el navegador.
- `response.ok` es `true` si el código está entre 200 y 299.
- `try/catch` atrapa errores de red o de código.

## 11.4. Promesas

Una promesa representa un valor que llegará después:

```ts
const promise = fetch('/api/health');
promise.then((response) => response.json()).then((data) => console.log(data));
```

`async/await` es azúcar para escribir lo mismo de forma más legible.

## 11.5. Laboratorio 10

1. Arranca `npm run dev`.
2. Abre la consola del navegador.
3. Ejecuta:

```js
const r = await fetch('/api/health');
console.log(r.status);
console.log(await r.json());
```

4. Abre la pestaña **Network** y busca la petición.
5. Responde: ¿qué método usó? ¿qué código devolvió? ¿qué cuerpo?

---

# 12. Node y Express: el servidor

## 12.1. Node

Node ejecuta JavaScript fuera del navegador. No tiene `document` ni `window`, pero tiene acceso a
archivos, red y procesos.

## 12.2. Express

Express es una biblioteca para crear servidores HTTP.

```ts
const app = express();
app.use(express.json());
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});
```

- `app.use` registra middleware.
- `express.json()` convierte el cuerpo JSON en objeto.
- `app.get` define una ruta GET.
- `req` es la petición; `res` la respuesta.

## 12.3. El arranque real

```ts
const config = loadConfig();
const pool = createPool(config.databaseUrl);
const app = createApp({ pool });

const server = app.listen(config.port, () => {
  logger.info(`API escuchando en http://localhost:${config.port}`);
});
```

- `loadConfig()` lee variables de entorno.
- `createPool` abre conexiones a PostgreSQL.
- `createApp` arma la aplicación.
- `listen` pone el servidor a escuchar.

## 12.4. Rutas REST

```ts
router.get('/', async (_req, res) => {
  res.json(await tasks.list());
});

router.post('/', async (req, res) => {
  const input = TaskInput.parse(req.body);
  res.status(201).json(await tasks.create(input));
});
```

- `GET /api/tasks` lista.
- `POST /api/tasks` crea.
- `TaskInput.parse` valida con Zod.
- `201` significa creado.

## 12.5. Middleware de errores

```ts
const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    res.status(400).json({ error: 'Datos no válidos', issues: error.issues });
    return;
  }
  logger.error('Error no controlado', error);
  res.status(500).json({ error: 'Error interno del servidor' });
};
```

Un middleware de errores evita que un fallo tumbe el servidor y devuelve una respuesta clara.

## 12.6. Laboratorio 11

Agrega una ruta de práctica:

```ts
app.get('/api/version', (_req, res) => {
  res.json({ version: '0.1.0' });
});
```

1. Colócala en `create-app.ts`, antes del 404 de `/api`.
2. Arranca `npm run dev:api`.
3. Visita `http://localhost:3000/api/version`.
4. Comprueba el JSON.

**Reto:** haz que la versión venga de `package.json` en lugar de estar escrita a mano.

---

# 13. PostgreSQL y SQL

## 13.1. Qué es una base de datos relacional

Una base de datos guarda datos en tablas:

```text
students
+----+--------+--------+
| id | name   | email  |
+----+--------+--------+
| 1  | Andrea | a@...  |
+----+--------+--------+
```

- fila: un registro;
- columna: un campo;
- clave primaria (`PRIMARY KEY`): identifica la fila;
- clave foránea (`FOREIGN KEY`): conecta con otra tabla.

## 13.2. SQL básico

```sql
SELECT id, title, done FROM tasks;

INSERT INTO tasks (title) VALUES ('Estudiar SQL');

UPDATE tasks SET done = true WHERE id = 1;

DELETE FROM tasks WHERE id = 1;
```

- `SELECT` lee.
- `INSERT` crea.
- `UPDATE` modifica.
- `DELETE` borra.
- `WHERE` limita a las filas que cumplen una condición.

## 13.3. La tabla real

```sql
CREATE TABLE tasks (
  id          integer     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title       text        NOT NULL CHECK (char_length(title) BETWEEN 1 AND 120),
  done        boolean     NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now()
);
```

- `GENERATED ALWAYS AS IDENTITY`: el id se genera solo.
- `NOT NULL`: no puede quedar vacío.
- `CHECK`: valida una regla.
- `DEFAULT`: valor si no se envía.
- `timestamptz`: fecha con zona horaria.

## 13.4. Consultas parametrizadas

Nunca hagas esto:

```ts
await pool.query(`SELECT * FROM tasks WHERE id = ${id}`);
```

Es vulnerable a inyección SQL. Haz esto:

```ts
await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
```

`$1` es un parámetro. El driver lo escapa.

## 13.5. Migraciones

Una migración es un archivo que cambia la base:

```text
db/migrations/001_init.sql
db/migrations/002_schedules.sql
db/migrations/003_add_rooms.sql
```

Se aplican en orden. No edites una migración ya aplicada: crea otra.

## 13.6. El modelo futuro de Kairo

```text
students
terms
courses
sections
meetings
enrollments
academic_events
```

Relaciones:

- un estudiante tiene muchas inscripciones;
- un curso tiene muchas secciones;
- una sección tiene muchos encuentros;
- una inscripción conecta estudiante y sección;
- un evento académico pertenece a un término.

`enrollments` es muchos-a-muchos: un estudiante puede tener muchas secciones y una sección puede
tener muchos estudiantes.

## 13.7. Laboratorio 12

Con Docker encendido:

```powershell
docker compose exec db psql -U app -d app -c "\dt"
docker compose exec db psql -U app -d app -c "SELECT * FROM tasks;"
```

Luego:

```sql
INSERT INTO tasks (title) VALUES ('Aprender SQL');
SELECT * FROM tasks;
```

**Comprueba:** ¿qué diferencia hay entre `\dt` y una consulta SQL?

---

# 14. Pruebas: la red de seguridad

## 14.1. Por qué probar

Una prueba automática responde: “¿sigue funcionando lo que ya funcionaba?”. Sin pruebas, cada
cambio es una apuesta.

## 14.2. La pirámide

```text
        E2E        pocas, lentas, prueban la app completa
      Integración  medianas, prueban API + base
    Unitarias      muchas, rápidas, prueban funciones
```

## 14.3. Una prueba real

```ts
test('la vista semanal muestra materias y advierte el choque', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tu semana, sin choques.');
  await expect(page.getByText('Choque detectado')).toBeVisible();
  await expect(
    page.getByText(/Parcial de Cálculo III.*se cruza con Parcial de Física II/),
  ).toBeVisible();
});
```

- `test` define la prueba.
- `page` es el navegador controlado.
- `goto` abre la página.
- `expect(...).toBeVisible()` comprueba lo que ve el usuario.

## 14.4. El patrón AAA

```text
Arrange: preparar datos
Act:     hacer la acción
Assert:  comprobar el resultado
```

## 14.5. Laboratorio 13

Agrega una prueba E2E para el buscador:

1. Abre la página.
2. Escribe “Física” en el buscador.
3. Comprueba que aparece “Física II”.
4. Comprueba que el contador dice cuántos eventos encontró.

Ejecuta:

```powershell
npm run test:e2e
```

**Regla:** una prueba debe fallar si la funcionalidad se rompe. Si pasa siempre, no sirve.

---

# 15. Git y GitHub: historia y colaboración

## 15.1. Qué es Git

Git guarda fotos del proyecto. Cada foto es un **commit**.

```text
working tree  →  staging area  →  commit  →  remoto
```

- working tree: tus archivos actuales;
- staging: lo que preparaste con `git add`;
- commit: la foto guardada;
- remoto: GitHub.

## 15.2. Comandos esenciales

| Comando | Qué hace |
| --- | --- |
| `git status` | Muestra qué cambió |
| `git diff` | Muestra las líneas cambiadas |
| `git add archivo` | Prepara un archivo |
| `git add -A` | Prepara todo |
| `git commit -m "mensaje"` | Guarda la foto |
| `git log --oneline` | Lista commits |
| `git switch -c rama` | Crea y cambia a una rama |
| `git switch main` | Vuelve a main |
| `git restore archivo` | Descarta cambios no preparados |
| `git push` | Sube commits |
| `git pull` | Trae cambios |

## 15.3. Ramas

Una rama es una línea de trabajo paralela:

```powershell
git switch -c feat/buscador
```

Haces cambios, commits y push. Luego abres un **Pull Request** para revisar antes de fusionar.

## 15.4. Pull Request

Un PR no es un botón para fusionar. Es una conversación:

- qué cambió;
- por qué;
- cómo se probó;
- qué riesgos hay.

En tu repo, `main` está protegida: no se puede pushear directo. Todo entra por PR y con CI verde.

## 15.5. Convención de commits

```text
feat: agrega detección de choques
fix: corrige el cálculo de fin de semana
docs: explica el modelo de datos
test: cubre el buscador
refactor: separa la vista del modelo
chore: actualiza dependencias
```

## 15.6. Laboratorio 14

1. Crea una rama:

```powershell
git switch -c practica/git
```

2. Cambia un texto pequeño.
3. Ejecuta `git diff`.
4. Ejecuta `git add -A`.
5. Ejecuta `git commit -m "docs: practica de git"`.
6. Ejecuta `git log --oneline -3`.
7. Vuelve a `main` con `git switch main`.

No hagas push todavía. Primero entiende qué guardaste.

---

# 16. Depurar: leer los errores

## 16.1. Anatomía de un error

```text
TypeError: Cannot read properties of null (reading 'textContent')
    at renderSummary (schedule.view.ts:427:18)
```

- `TypeError`: tipo de error.
- `Cannot read properties of null`: qué pasó.
- `schedule.view.ts:427:18`: archivo, línea, columna.

## 16.2. Método de 6 pasos

1. **Reproduce** el error siempre igual.
2. **Lee** el mensaje completo, no solo la primera línea.
3. **Localiza** el archivo y la línea.
4. **Hipótesis:** ¿qué valor es `null`? ¿por qué?
5. **Comprueba** con `console.log` o un breakpoint.
6. **Corrige** y vuelve a probar.

## 16.3. Herramientas del navegador

| Pestaña | Para qué |
| --- | --- |
| Elements | Ver y editar HTML/CSS |
| Console | Ver errores y ejecutar JavaScript |
| Network | Ver peticiones, códigos y respuestas |
| Application | Ver localStorage, cookies, caché |
| Lighthouse | Accesibilidad, SEO, rendimiento |

## 16.4. Errores comunes

| Error | Causa probable | Solución |
| --- | --- | --- |
| `Cannot read properties of null` | El elemento no existe | Revisa el `id` y el orden de carga |
| `undefined is not a function` | Nombre mal escrito o no importado | Revisa el import |
| `404` | Ruta inexistente | Revisa método y URL |
| `500` | Error del servidor | Mira la terminal y los logs |
| `CORS` | Otro origen sin permiso | Configura CORS o usa el proxy |
| `Unexpected token` | JSON o sintaxis inválida | Revisa el cuerpo |
| `Module not found` | Ruta mal escrita | Revisa `./` y `../` |

## 16.5. Laboratorio 15

Rompe algo a propósito:

1. Cambia `id="weekView"` por `id="semana"`.
2. Abre la app.
3. Lee el error.
4. Arregla el `id`.
5. Escribe en tu cuaderno qué aprendiste.

---

# 17. Estructuras de datos y algoritmos

## 17.1. Por qué importan

Un algoritmo es una secuencia de pasos para resolver un problema. Una estructura de datos es una
forma de organizar información.

El curso incluye estructuras y algoritmos. No las veas como teoría: son herramientas.

## 17.2. Complejidad

| Notación | Significado | Ejemplo |
| --- | --- | --- |
| O(1) | Constante | Acceder a `array[0]` |
| O(log n) | Logarítmica | Búsqueda binaria |
| O(n) | Lineal | Recorrer un array |
| O(n log n) | Casi lineal | Ordenar |
| O(n²) | Cuadrática | Dos bucles anidados |

La detección de choques actual es O(n²). Para 40 eventos es instantánea. Para 10.000, habría que
ordenar por hora y comparar solo vecinos.

## 17.3. Estructuras del curso

| Estructura | Idea | Uso |
| --- | --- | --- |
| Array | Lista indexada | Eventos, materias |
| Pila (stack) | Último entra, primero sale | Deshacer, historial |
| Cola (queue) | Primero entra, primero sale | Turnos, tareas |
| Lista enlazada | Nodos con puntero | Inserciones frecuentes |
| Árbol | Jerarquía | Carpetas, decisiones |
| Grafo | Nodos y conexiones | Rutas, dependencias |

## 17.4. Búsqueda y ordenamiento

- Búsqueda lineal: recorre hasta encontrar. O(n).
- Búsqueda binaria: divide a la mitad. Requiere datos ordenados. O(log n).
- Ordenamiento por burbuja: didáctico, O(n²).
- Quicksort / mergesort: O(n log n).

## 17.5. Laboratorio 16

Implementa y prueba:

```ts
function hasConflict(
  a: { start: number; end: number },
  b: { start: number; end: number },
): boolean {
  return Math.min(a.end, b.end) - Math.max(a.start, b.start) > 0;
}
```

Casos:

- `[420, 540]` vs `[480, 600]` → `true`;
- `[420, 540]` vs `[540, 660]` → `false`;
- `[600, 720]` vs `[420, 540]` → `false`.

Luego escribe una versión que reciba strings `"07:00"` y use `toMinutes`.

---

# 18. Seguridad, accesibilidad y rendimiento

## 18.1. Seguridad

- Valida en el servidor, no solo en el navegador.
- Usa consultas parametrizadas.
- Nunca subas `.env`.
- Escapa datos antes de `innerHTML`.
- No confíes en el cliente para permisos.
- Usa contraseñas hasheadas, nunca texto plano.
- Limita el tamaño del cuerpo (`express.json({ limit: '100kb' })`).

## 18.2. Accesibilidad

- Usa HTML semántico.
- Asocia `<label>` con cada campo.
- Asegura contraste suficiente.
- Permite navegar con teclado.
- Usa `aria-label` cuando el texto visible no basta.
- Objetivos táctiles de al menos 44 px.

Tu proyecto ya mide esto con Lighthouse.

## 18.3. Rendimiento

- No repintar toda la página sin necesidad.
- Evitar `innerHTML` gigantes en bucles.
- Cargar solo lo necesario.
- Comprimir imágenes.
- Medir con Lighthouse, no adivinar.

## 18.4. Laboratorio 17

1. Abre DevTools → Lighthouse.
2. Analiza `http://localhost:5173/`.
3. Anota accesibilidad, buenas prácticas y SEO.
4. Navega la app solo con `Tab` y `Enter`.
5. Anota qué elemento pierde el foco o no se puede usar.

---

# 19. Proyecto final: una funcionalidad completa

Vas a conectar la pantalla con PostgreSQL. Este es el reto que une todo.

## 19.1. Historia

> Como estudiante quiero guardar mis eventos para que sigan ahí al cerrar el navegador.

## 19.2. Criterios de aceptación

- Existe una tabla `academic_events`.
- `POST /api/events` crea un evento válido.
- `GET /api/events` devuelve los eventos.
- La pantalla carga desde la API, no desde `DEMO_EVENTS`.
- Si la API falla, se muestra un mensaje.
- Hay pruebas unitarias, de integración y E2E.
- El PR tiene CI verde.

## 19.3. Orden de trabajo

1. **Modelo:** define `AcademicEvent` y su validación Zod.
2. **Migración:** crea la tabla con `002_academic_events.sql`.
3. **Repositorio:** funciones `list`, `create`, `remove` con SQL parametrizado.
4. **Rutas:** `GET`, `POST`, `DELETE` en `schedule.routes.ts`.
5. **Aplicación:** monta el router en `create-app.ts`.
6. **Frontend:** crea `schedule.api.ts` con `fetch`.
7. **Vista:** reemplaza `DEMO_EVENTS` por la carga de la API.
8. **Estados:** loading, error, vacío.
9. **Pruebas:** unitarias, integración y E2E.
10. **Documentación:** actualiza PRD, mapa y README.

## 19.4. Cómo saber que está bien

- Puedes explicar cada archivo que tocaste.
- Puedes borrar la base, migrar y volver a levantar sin pasos secretos.
- Otra persona puede seguir tus instrucciones.
- Las pruebas fallan si rompes algo importante.

---

# 20. Chuleta de comandos

## Terminal

```powershell
pwd                     # dónde estoy
ls                      # listar archivos
cd ruta                 # cambiar de carpeta
code .                  # abrir VS Code
```

## Proyecto

```powershell
npm install             # instalar dependencias
npm run dev             # API + web
npm run dev:web         # solo web
npm run check           # lint + tipos + unitarias
npm run test            # unitarias
npm run test:integration
npm run test:e2e
npm run build
npm run migrate
npm run seed
```

## Git

```powershell
git status
git diff
git add -A
git commit -m "feat: ..."
git switch -c feat/mi-rama
git switch main
git pull
git push
git log --oneline -5
```

## Docker

```powershell
docker compose up -d --wait
docker compose ps
docker compose logs -f db
docker compose down
```

## SQL

```sql
SELECT * FROM tasks;
INSERT INTO tasks (title) VALUES ('Nueva tarea');
UPDATE tasks SET done = true WHERE id = 1;
DELETE FROM tasks WHERE id = 1;
```

---

# 21. Glosario

| Término | Significado |
| --- | --- |
| API | Interfaz para que dos programas hablen |
| Array | Lista ordenada de valores |
| Async/await | Forma de esperar operaciones lentas |
| Booleano | Verdadero o falso |
| Commit | Foto guardada del proyecto |
| CSS | Lenguaje de estilos |
| DOM | Árbol de objetos del HTML |
| Endpoint | Ruta de una API |
| Estado | Datos que cambian en la app |
| Función | Bloque reutilizable de código |
| Git | Sistema de control de versiones |
| GitHub | Plataforma para alojar repositorios |
| HTML | Lenguaje de estructura |
| HTTP | Protocolo de comunicación web |
| JSON | Formato de datos con llaves y valores |
| Migración | Cambio versionado a la base de datos |
| Módulo | Archivo que exporta e importa código |
| npm | Administrador de paquetes de Node |
| Null | Ausencia intencional de valor |
| Objeto | Colección de propiedades |
| PR | Pull Request: propuesta de cambios |
| PostgreSQL | Base de datos relacional |
| Promise | Valor que llegará después |
| Reactivo | Que responde a eventos o cambios |
| Repositorio | Lugar donde se guarda el código |
| Responsive | Que se adapta a distintos tamaños |
| SQL | Lenguaje de consulta de datos |
| String | Texto |
| TypeScript | JavaScript con tipos |
| UI | Interfaz de usuario |
| Undefined | Valor aún no asignado |
| Vite | Servidor y empaquetador del frontend |
| Zod | Biblioteca de validación de datos |

---

# 22. Autoevaluación

Marca tu nivel real, no el que te gustaría tener.

## Nivel 1: puedo explicar

- [ ] Sé qué hace `index.html`.
- [ ] Sé qué hace `main.ts`.
- [ ] Sé qué es un evento del horario.
- [ ] Sé qué es un choque.
- [ ] Sé qué comando arranca la app.

## Nivel 2: puedo modificar

- [ ] Puedo cambiar un texto sin romper la página.
- [ ] Puedo cambiar un color desde una variable CSS.
- [ ] Puedo agregar un evento a `DEMO_EVENTS`.
- [ ] Puedo cambiar el día de una clase.
- [ ] Puedo leer un error y encontrar el archivo.

## Nivel 3: puedo construir

- [ ] Puedo escribir una función con parámetros y `return`.
- [ ] Puedo recorrer un array con `filter` y `map`.
- [ ] Puedo crear un elemento con `createElement`.
- [ ] Puedo escuchar un clic con `addEventListener`.
- [ ] Puedo crear una rama y un commit.

## Nivel 4: puedo defender

- [ ] Puedo explicar el recorrido de datos de la pantalla.
- [ ] Puedo explicar la regla de choques.
- [ ] Puedo explicar qué es una API y un código HTTP.
- [ ] Puedo explicar qué es una migración.
- [ ] Puedo explicar por qué `main` está protegida.
- [ ] Puedo mostrar una prueba que falla si rompo algo.

Si no marcas un nivel, ese es tu próximo tema. No saltes.

---

# 23. Cómo seguir aprendiendo

## 23.1. Una cosa por sesión

No intentes aprender HTML, CSS, JavaScript, SQL y Git el mismo día. Elige **un** concepto y
practícalo hasta poder explicarlo.

## 23.2. Leer código ajeno

Abre un archivo y responde:

1. ¿Qué importa?
2. ¿Qué exporta?
3. ¿Qué recibe?
4. ¿Qué devuelve?
5. ¿Qué cambia fuera de la función?

## 23.3. Escribir sin copiar

Mira un ejemplo, ciérralo y escríbelo de memoria. Si te trabas, vuelve a mirar solo la parte que
olvidaste. Eso se llama **recuperación activa** y es más efectivo que releer.

## 23.4. Enseñar

Explícale a alguien, o a una grabadora, lo que aprendiste. Si te trabas, encontraste un hueco.

## 23.5. Pedir ayuda a la IA

Plantilla:

```text
Contexto: estoy en este archivo y quiero lograr esto.
Código: [pega solo lo necesario]
Error: [pega el mensaje completo]
Esperaba: [qué debía pasar]
Pasó: [qué pasó]
No entiendo: [la parte exacta]
No me des la solución completa: explícame el concepto y hazme preguntas.
```

## 23.6. Checklist antes de decir “ya está”

- [ ] La app arranca.
- [ ] No hay errores en consola.
- [ ] `npm run check` pasa.
- [ ] Las pruebas nuevas cubren lo que cambié.
- [ ] Probé a 375 px y 1280 px.
- [ ] Revisé teclado y contraste.
- [ ] El commit tiene un mensaje claro.
- [ ] El PR explica qué, por qué y cómo se probó.

---

# 24. Tu siguiente paso

Haz esto hoy, no mañana:

1. Abre `src/schedules/schedule.demo.ts`.
2. Agrega una materia llamada “Estadística” el martes de 14:00 a 16:00.
3. Ejecuta `npm run dev:web`.
4. Encuéntrala en la semana.
5. Cambia el día a jueves.
6. Explica en voz alta qué cambió y por qué.
7. Escribe en `docs/cuaderno.md` las tres preguntas: qué entró, qué procesó, qué salió.

Cuando termines, ya no estarás “viendo código”. Estarás **programando**.

Y cuando puedas explicar ese cambio sin ayuda, vuelve y pídeme el siguiente reto: la conexión real
con PostgreSQL.

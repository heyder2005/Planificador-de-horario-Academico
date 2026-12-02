// ============================================================
// ARCHIVO:      src/shared/db.ts
// FUNCIÓN:      crea y exporta el Pool de conexiones a PostgreSQL.
// CONTIENE:     createPool(connectionString) y el tipo Pool reexportado de pg.
// ASIGNACIÓN:   Sprint 2 · H2.2 y H5.1.
// EJECUTA:      lo usan server.ts, los repositorios y las pruebas de integración.
// DÓNDE CAMBIAR: la cadena de conexión viene de DATABASE_URL; el máximo de conexiones está en max: 10.
// ============================================================

// Conexión a PostgreSQL con el driver `pg`, sin ORM.
// Un Pool reutiliza conexiones abiertas en vez de abrir una por cada consulta.
import pg from 'pg';

export type { Pool } from 'pg';

export function createPool(connectionString: string): pg.Pool {
  return new pg.Pool({ connectionString, max: 10 });
}

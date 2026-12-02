-- ============================================================
-- ARCHIVO:      db/init/01-create-test-db.sql
-- FUNCIÓN:      crea la base app_test que usan las pruebas de integración.
-- CONTIENE:     CREATE DATABASE app_test.
-- ASIGNACIÓN:   Sprint 0 · H0.4 (entorno de pruebas reproducible con Docker).
-- EJECUTA:      Docker lo corre una sola vez, al crear el volumen de PostgreSQL.
-- DÓNDE CAMBIAR: si necesitas otra base de pruebas, agrega el CREATE DATABASE aquí y recrea el volumen.
-- ============================================================

-- Docker ejecuta este archivo UNA sola vez, la primera vez que crea el volumen de datos.
-- Crea una base aparte para las pruebas de integración, así nunca borran tus datos de desarrollo.
CREATE DATABASE app_test;

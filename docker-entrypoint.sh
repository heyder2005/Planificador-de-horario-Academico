#!/bin/sh
# ============================================================
# ARCHIVO:      docker-entrypoint.sh
# FUNCIÓN:      aplica las migraciones y arranca la API cuando el contenedor inicia.
# CONTIENE:     node db/migrate.ts y exec node src/app/server.ts.
# ASIGNACIÓN:   Sprint 0/2 · H0.4 y H5.1.
# EJECUTA:      lo llama la imagen final al arrancar el contenedor.
# DÓNDE CAMBIAR: si agregas un paso de arranque, ponlo antes del exec y explica por qué.
# ============================================================

# Se ejecuta al arrancar el contenedor.
set -e

# 1. Aplica las migraciones pendientes.
node db/migrate.ts

# 2. Arranca el servidor. `exec` reemplaza este shell por Node, así Node recibe
#    directamente las señales SIGTERM/SIGINT de Docker y puede cerrar en orden (Unidad 4).
#    Sin `exec`, la señal le llega al shell y Node muere sin despedirse.
exec node src/app/server.ts

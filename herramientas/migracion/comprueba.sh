#!/usr/bin/env bash
# Construye la PWA y pasa todas las pruebas; si algo falla o se omite, sale con error. Es lo mismo que ejecuta GitHub Actions.
#   comprueba.sh CARPETA_CON_NextStop.js_Y_VOCES SALIDA [CAPTURAS]      (SALIDA debe estar vacía o no existir)
set -euo pipefail
[ $# -ge 2 ] || { sed -n 2,3p "$0"; exit 2; }
aqui=$(cd "$(dirname "$0")" && pwd)
[ -z "$(ls -A "$2" 2>/dev/null)" ] || { echo "La carpeta $2 no está vacía" >&2; exit 2; }
python3 "$aqui/construir.py" "$1/NextStop.js" "$1" "$2"
node "$aqui/nucleo.js" "$2"
VOCES="$1" SIN_OMITIR=1 node "$aqui/prueba.js" "$1/NextStop.js" "$2" ${3:+"$3"}

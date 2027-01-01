#!/usr/bin/env bash
# Construye la PWA desde fuentes/ y pasa todas las pruebas; si algo falla o se omite, sale con error. Es lo mismo que ejecuta GitHub Actions.
#   comprueba.sh CARPETA_DE_MAIN SALIDA [CAPTURAS]      (SALIDA debe estar vacía o no existir)
# De main salen las voces y el NextStop.js publicado, que solo se usa para comparar las pantallas.
# Con JS=ruta/NextStop.js usa ese archivo ya empaquetado en vez de fuentes/, por ejemplo el publicado en main.
set -euo pipefail
[ $# -ge 2 ] || { sed -n 2,5p "$0"; exit 2; }
aqui=$(cd "$(dirname "$0")" && pwd)
[ -z "$(ls -A "$2" 2>/dev/null)" ] || { echo "La carpeta $2 no está vacía" >&2; exit 2; }
node "$aqui/rollback-cache.mjs"
js=${JS:-}
if [ -z "$js" ]; then
  fuentes=$(cd "$aqui/../../fuentes" && pwd)
  tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
  python3 "$fuentes/construir.py" "$tmp"
  node "$fuentes/prueba.mjs" "$tmp"
  node "$aqui/limites.mjs"
  node "$fuentes/prueba-nucleo.mjs"
  node "$fuentes/prueba-nucleo-mates.mjs"
  node "$fuentes/pruebas-corrector/medir.mjs"
  node "$fuentes/pruebas-corrector/traduccion-decision.mjs"
  js=$tmp/NextStop.js
fi
python3 "$aqui/construir.py" "$js" "$1" "$2"
if [ -z "${JS:-}" ]; then      # las páginas de la PWA son exactamente las que salen de fuentes/
  for p in portada:hub ingles:en mates:ma; do cmp "$tmp/${p%:*}.html" "$2/paginas/${p#*:}.html"; done
  echo "bien  las tres páginas de la PWA son las de fuentes/"
fi
VOCES="$1" SIN_OMITIR=1 node "$aqui/prueba.js" "$1/NextStop.js" "$2" ${3:+"$3"}

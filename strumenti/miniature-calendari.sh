#!/usr/bin/env bash
# Rifà elenco dei modelli, ornati e miniature della vetrina. Uso: strumenti/miniature-calendari.sh [modello …]
set -euo pipefail; cd "$(dirname "$0")/.."; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
( cd calendari/modelli; ls *.js | grep -v '^elenco.js$' | python3 -c "import sys,json; print('/* generato da strumenti/miniature-calendari.sh */\nCALENDARIO.FILE_MODELLI = ' + json.dumps(sys.stdin.read().split()) + ';')" > "$T/elenco.js"; mv "$T/elenco.js" elenco.js )
node strumenti/genera-ornati.mjs; mkdir -p calendari/miniature; node strumenti/scatta-calendari.mjs "$T" 1280 "${@:-tutti}"
python3 - "$T" <<'PY'
import sys, pathlib
from PIL import Image
for f in pathlib.Path(sys.argv[1]).glob('*-1280.jpg'):
    im = Image.open(f); im = im.crop((0, 0, im.width, min(im.height, 960))); im.resize((840, round(im.height * 840 / im.width)), Image.LANCZOS).save('calendari/miniature/' + f.name.replace('-1280.jpg', '.webp'), quality=80, method=6)
PY

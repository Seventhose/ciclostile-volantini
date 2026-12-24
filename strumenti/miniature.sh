#!/usr/bin/env bash
# rifà le miniature del campionario: miniature.sh <cartella temporanea> [id…]
set -euo pipefail
qui="$(cd "$(dirname "$0")" && pwd)"; tmp="$1"; shift; mkdir -p -- "$tmp" "$qui/../app/miniature"
node "$qui/esporta.mjs" "$tmp" png:100 "${@:-tutti}"
python3 - "$tmp" "$qui/../app/miniature" <<'E'
import sys, pathlib
from PIL import Image
a, b = map(pathlib.Path, sys.argv[1:3]); n = 0
for f in sorted(a.glob('??-??*.png')):
    i = Image.open(f).convert('RGB'); alto = 456 if i.height > i.width else 312; i = i.resize((round(i.width * alto / i.height), alto), Image.LANCZOS); i.save(b / (f.stem + '.webp'), 'WEBP', quality=78, method=6); n += 1
print(n, 'miniature,', sum(f.stat().st_size for f in b.glob('*.webp')) // 1024, 'KB')
E

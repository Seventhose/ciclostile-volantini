#!/usr/bin/env bash
# Fa dist/Ciclostile-<versione>-windows-portatile.zip: si estrae e si apre, senza installare. Uso: strumenti/portatile-windows.sh [cartella di uscita]
set -euo pipefail
cd "$(dirname "$0")/.."
versione="$(sed -n "s/.*version: '\([0-9.]*\)'.*/\1/p" connettore/ciclostile-mcp.mjs | head -1)"; [ -n "$versione" ]
if [ $# -gt 0 ]; then uscita="$(realpath -m -- "$1")"; else uscita="$PWD/dist"; fi
T="$(mktemp -d)"; trap 'rm -rf -- "$T"' EXIT; C="$T/Ciclostile"; mkdir -p "$C" "$uscita"
# solo i file seguiti da git, com'è la cartella adesso
git ls-files -z -- app calendari connettore docs strumenti/chrome.mjs strumenti/banco.html README.md CREDITI.md LICENSE LICENSE-CC-BY-4.0.txt | tar --null -T - -cf - | tar -xf - -C "$C"
cp strumenti/windows/Ciclostile.bat strumenti/windows/Calendari.bat strumenti/windows/LEGGIMI.txt "$C/"; printf '%s\r\n' "$versione" > "$C/VERSIONE.txt"
for f in "$C"/*.bat; do if LC_ALL=C grep -q '[^[:print:][:space:]]' "$f" || ! grep -q $'\r$' "$f"; then echo "$f: servono solo segni ASCII e fine riga di Windows" >&2; exit 1; fi; done
# stessa data a tutti i file: lo stesso contenuto dà sempre lo stesso zip
find "$C" -exec touch -h -d "@$(git log -1 --format=%ct)" {} +
nome="Ciclostile-$versione-windows-portatile.zip"
( cd "$T" && find Ciclostile | LC_ALL=C sort | TZ=UTC zip -X -9 -q "$nome" -@ ); mv -f -- "$T/$nome" "$uscita/$nome"
( cd "$uscita" && sha256sum "$nome" > "$nome.sha256" && du -h "$nome" )

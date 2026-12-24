#!/usr/bin/env bash
# Fa dist/Ciclostile-<versione>-x86_64.AppImage. Uso: strumenti/appimage.sh [cartella di uscita]
# Vuole mksquashfs (squashfs-tools) e il motore ufficiale delle AppImage, https://github.com/AppImage/type2-runtime:
#   APPIMAGE_RUNTIME=/percorso/runtime-x86_64   oppure
#   APPIMAGE_DA=/percorso/Unaltra.AppImage      per prenderlo da una AppImage di cui ti fidi: viene eseguita.
set -euo pipefail
cd "$(dirname "$0")/.."
versione="$(sed -n "s/.*version: '\([0-9.]*\)'.*/\1/p" connettore/ciclostile-mcp.mjs | head -1)"; [ -n "$versione" ]
if [ $# -gt 0 ]; then uscita="$(realpath -m -- "$1")"; else uscita="$PWD/dist"; fi
T="$(mktemp -d)"; trap 'rm -rf -- "$T"' EXIT; A="$T/Ciclostile.AppDir"; dentro="$A/usr/share/ciclostile"; mkdir -p "$dentro" "$uscita"

if [ -n "$(printenv APPIMAGE_RUNTIME || :)" ]; then cp -- "$APPIMAGE_RUNTIME" "$T/motore"
elif [ -n "$(printenv APPIMAGE_DA || :)" ]; then da="$(realpath -- "$APPIMAGE_DA")"; head -c "$("$da" --appimage-offset)" -- "$da" > "$T/motore"
else echo "Manca il motore: leggi le prime righe di questo script." >&2; exit 1; fi
file -b "$T/motore" | grep -q '^ELF 64-bit.*x86-64' || { echo "Il motore non è un programma x86-64." >&2; exit 1; }

# solo i file seguiti da git, com'è la cartella adesso
git ls-files -z -- app calendari connettore docs strumenti/chrome.mjs strumenti/banco.html README.md CREDITI.md LICENSE LICENSE-CC-BY-4.0.txt | tar --null -T - -cf - | tar -xf - -C "$dentro"
printf '%s-%s\n' "$versione" "$(cd "$dentro" && find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum | sha256sum | cut -c1-12)" > "$dentro/VERSIONE"
install -m755 strumenti/appimage/AppRun "$A/AppRun"
cp strumenti/appimage/ciclostile.desktop "$A/"
sed -i "/^Terminal=/a X-AppImage-Version=$versione" "$A/ciclostile.desktop"
cp app/icona.svg "$A/ciclostile.svg"; cp strumenti/appimage/icona-256.png "$A/.DirIcon"
chmod -R u+rwX,go+rX,go-w "$A"

nome="Ciclostile-$versione-x86_64.AppImage"
SOURCE_DATE_EPOCH="$(git log -1 --format=%ct)" mksquashfs "$A" "$T/corpo" -comp zstd -Xcompression-level 19 -root-owned -noappend -no-xattrs -quiet -no-progress
cat "$T/motore" "$T/corpo" > "$T/$nome"; chmod 755 "$T/$nome"; mv -f -- "$T/$nome" "$uscita/$nome"
( cd "$uscita" && sha256sum "$nome" > "$nome.sha256" && du -h "$nome" )

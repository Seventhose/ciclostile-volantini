#!/usr/bin/env bash
# Fa dist/Ciclostile-<versione>-mac.dmg. Solo su un Mac con gli strumenti di Xcode. Uso: strumenti/mac/app.sh [cartella di uscita]
# Con PROVA=1 fa invece Ciclostile Prova.app, che prova.sh comanda da fuori.
set -euo pipefail
cd "$(dirname "$0")/../.."
versione="$(sed -n "s/.*version: '\([0-9.]*\)'.*/\1/p" connettore/ciclostile-mcp.mjs | head -1)"; [ -n "$versione" ]
mkdir -p "${1:-dist}"; uscita="$(cd "${1:-dist}" && pwd)"; T="$(mktemp -d)"; trap 'rm -rf -- "$T"' EXIT
nome=Ciclostile; id=io.github.seventhose.ciclostile; opzioni=(); if [ -n "${PROVA:-}" ]; then nome='Ciclostile Prova'; id="$id.prova"; opzioni=(-D PROVA); fi
A="$T/disco/$nome.app"; R="$A/Contents/Resources"; mkdir -p "$A/Contents/MacOS" "$R/programma"

for m in arm64 x86_64; do swiftc -O -swift-version 5 -target "$m-apple-macos12.0" ${opzioni[@]+"${opzioni[@]}"} strumenti/mac/Ciclostile.swift -o "$T/$m"; done
lipo -create "$T/arm64" "$T/x86_64" -output "$A/Contents/MacOS/Ciclostile"
# solo i file seguiti da git
git ls-files -z -- app calendari connettore docs strumenti/chrome.mjs strumenti/banco.html README.md CREDITI.md LICENSE LICENSE-CC-BY-4.0.txt | xargs -0 tar -cf - | tar -xf - -C "$R/programma"
mkdir "$T/i.iconset"; for l in 16 32 128 256 512; do sips -z $l $l strumenti/mac/icona-1024.png --out "$T/i.iconset/icon_${l}x$l.png" >/dev/null; sips -z $((l*2)) $((l*2)) strumenti/mac/icona-1024.png --out "$T/i.iconset/icon_${l}x$l@2x.png" >/dev/null; done; iconutil -c icns "$T/i.iconset" -o "$R/Ciclostile.icns"
cat > "$A/Contents/Info.plist" <<FINE
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleName</key><string>$nome</string><key>CFBundleIdentifier</key><string>$id</string><key>CFBundleExecutable</key><string>Ciclostile</string><key>CFBundleIconFile</key><string>Ciclostile</string>
<key>CFBundlePackageType</key><string>APPL</string><key>CFBundleShortVersionString</key><string>$versione</string><key>CFBundleVersion</key><string>$versione</string><key>CFBundleDevelopmentRegion</key><string>it</string>
<key>LSMinimumSystemVersion</key><string>12.0</string><key>LSApplicationCategoryType</key><string>public.app-category.graphics-design</string><key>NSHighResolutionCapable</key><true/><key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict>
</dict></plist>
FINE
plutil -lint "$A/Contents/Info.plist" >/dev/null
# firma senza certificato: i Mac con processore Apple non aprono programmi senza nessuna firma
xattr -cr "$A"; codesign --force --sign - "$A"; codesign --verify --strict "$A"
if [ -n "${PROVA:-}" ]; then rm -rf -- "$uscita/$nome.app"; mv -- "$A" "$uscita/"; exit 0; fi
ln -s /Applications "$T/disco/Applicazioni"; cp strumenti/mac/LEGGIMI.txt "$T/disco/Prima di aprire.txt"
f="Ciclostile-$versione-mac.dmg"; hdiutil create -quiet -fs HFS+ -format UDZO -imagekey zlib-level=9 -volname "Ciclostile $versione" -srcfolder "$T/disco" "$T/$f"; mv -f -- "$T/$f" "$uscita/$f"
( cd "$uscita" && shasum -a 256 "$f" > "$f.sha256" && du -h "$f" )

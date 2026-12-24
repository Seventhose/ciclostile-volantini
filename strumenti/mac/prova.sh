#!/usr/bin/env bash
# Prova l'app sul Mac: installa quella vera dal .dmg e la apre, poi fa tutte le prove con la copia comandabile. Uso: strumenti/mac/prova.sh <dmg> <cartella per le foto>
set -uo pipefail
cd "$(dirname "$0")/../.."; dmg="$1"; mkdir -p "$2"; foto="$(cd "$2" && pwd)"; male=0; T="$(mktemp -d)"
esito() { if [ "$2" = 0 ]; then echo "✓ $1"; else echo "✗ $1"; male=$((male+1)); fi; }
sw_vers -productVersion; uname -m
hdiutil attach -quiet -nobrowse -readonly -mountpoint "$T/disco" "$dmg"; esito 'il disco si apre' $?; ls -la "$T/disco"
ditto "$T/disco/Ciclostile.app" /Applications/Ciclostile.app; esito 'si copia in Applicazioni' $?; hdiutil detach -quiet "$T/disco"
codesign --verify --strict /Applications/Ciclostile.app; esito 'la firma è intera' $?
[ "$(lipo -archs /Applications/Ciclostile.app/Contents/MacOS/Ciclostile)" = 'x86_64 arm64' ]; esito 'va su Intel e su Apple' $?
[ "$(find /Applications/Ciclostile.app/Contents/Resources/programma -type f | wc -l)" -eq "$(git ls-files -- app calendari connettore docs strumenti/chrome.mjs strumenti/banco.html README.md CREDITI.md LICENSE LICENSE-CC-BY-4.0.txt | wc -l)" ]; esito 'ci sono tutti i file' $?
open -a /Applications/Ciclostile.app; esito 'l’app vera si apre' $?; sleep 12; p="$(pgrep -f '^/Applications/Ciclostile.app/')"; [ -n "$p" ]; esito 'e resta aperta' $?; screencapture -x "$foto/app-vera.png"
osascript -e 'tell application id "io.github.seventhose.ciclostile" to quit' ; sleep 4; [ -z "$(pgrep -f '^/Applications/Ciclostile.app/')" ]; esito 'e si chiude' $?
PROVA=1 strumenti/mac/app.sh "$T"; esito 'la copia di prova si compila' $?
export APP_PROVA="$T/Ciclostile Prova.app/Contents/MacOS/Ciclostile" CICLOSTILE_SCARICA="$T/scarica"; mkdir -p "$CICLOSTILE_SCARICA" "$T/strumenti"
node strumenti/mac/prova-mac.mjs "$foto"; esito 'prove del Mac' $?
cp strumenti/prova-app.mjs "$T/strumenti/"; cp strumenti/mac/pilota.mjs "$T/strumenti/chrome.mjs"; node "$T/strumenti/prova-app.mjs" "$foto"; esito 'prove dell’app col motore di Safari' $?
CICLOSTILE_DIAGNOSI=1 node "$T/strumenti/prova-app.mjs" > "$T/giro2.txt"; r=$?; grep -E '✗|nessun errore' "$T/giro2.txt"; esito 'di nuovo, leggendo il testo degli errori' $r
# come la vede chi la scarica da Internet
xattr -w com.apple.quarantine "0081;00000000;Safari;" /Applications/Ciclostile.app; open -a /Applications/Ciclostile.app & sleep 8; screencapture -x "$foto/scaricata.png"
echo "$male problemi"; [ "$male" = 0 ]

#!/usr/bin/env bash
# Apre Ciclostile in una finestra sua. Con --menu lo aggiunge al menu delle applicazioni.
set -eu
qui="$(cd "$(dirname "$(readlink -f "$0")")" && pwd)"
pagina="file://$(printf '%s' "$qui" | sed 's/%/%25/g; s/#/%23/g; s/?/%3F/g; s/ /%20/g')/app/index.html"
if [ "${1:-}" = "--menu" ]; then
  menu="${XDG_DATA_HOME:-$HOME/.local/share}/applications"; mkdir -p "$menu"
  avvio="$(printf '%s' "$qui/ciclostile.sh" | sed 's/[\\"$`]/\\\\&/g; s/%/%%/g')"
  printf '[Desktop Entry]\nType=Application\nName=Ciclostile\nComment=Volantini pronti da stampare\nExec="%s"\nIcon=%s\nCategories=Graphics;Publishing;\n' "$avvio" "$qui/app/icona.svg" > "$menu/ciclostile.desktop"
  echo "Aggiunto al menu: $menu/ciclostile.desktop"; exit 0
fi
for b in google-chrome google-chrome-stable chromium chromium-browser microsoft-edge brave-browser; do
  if command -v "$b" >/dev/null 2>&1; then exec "$b" --app="$pagina"; fi
done
exec xdg-open "$qui/app/index.html"

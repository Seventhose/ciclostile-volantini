@echo off
rem Apre Ciclostile in una finestra sua, con Edge o Chrome. Se mancano, usa il browser predefinito.
setlocal DisableDelayedExpansion
set "QUI=%~dp0"
setlocal EnableDelayedExpansion
rem nell'indirizzo spazi, percento e cancelletto vanno scritti in codice, se no Edge apre una pagina vuota
set "URL=!QUI:%%=%%25!"
set "URL=!URL:#=%%23!"
set "URL=!URL: =%%20!"
set "URL=file:///!URL:\=/!app/index.html"
rem anche le lettere accentate: ci pensa PowerShell; se manca o e' bloccato resta l'indirizzo scritto sopra
set "PAGINA=!QUI!app\index.html"
for /f "usebackq delims=" %%U in (`powershell -NoProfile -Command "([uri]$env:PAGINA).AbsoluteUri.Replace([string][char]33,'%%21')" 2^>nul`) do set "URL=%%U"
for %%B in (msedge.exe chrome.exe) do for %%R in (HKLM HKCU) do (
  reg query "%%R\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\%%B" >nul 2>&1 && (start "" %%B --app="!URL!" & exit /b 0)
)
:semplice
start "" "!QUI!app\index.html"
exit /b 0

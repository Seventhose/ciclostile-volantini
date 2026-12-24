@echo off
rem Ciclostile portatile: apre l'app in una finestra sua, con Edge o Chrome. Non installa niente.
rem I lavori salvati e le impostazioni restano nella cartella Dati, qui accanto: seguono la chiavetta.
setlocal DisableDelayedExpansion
set "QUI=%~dp0"
setlocal EnableDelayedExpansion
if not exist "!QUI!app\index.html" goto estrai
rem nell'indirizzo spazi, percento e cancelletto vanno scritti in codice, se no Edge apre una pagina vuota
set "URL=!QUI:%%=%%25!"
set "URL=!URL:#=%%23!"
set "URL=!URL: =%%20!"
set "URL=file:///!URL:\=/!calendari/index.html"
rem anche le lettere accentate: ci pensa PowerShell; se manca o e' bloccato resta l'indirizzo scritto sopra
set "PAGINA=!QUI!calendari\index.html"
for /f "usebackq delims=" %%U in (`powershell -NoProfile -Command "([uri]$env:PAGINA).AbsoluteUri.Replace([string][char]33,'%%21')" 2^>nul`) do set "URL=%%U"
set "DATI=!QUI!Dati"
if not exist "!DATI!" md "!DATI!" 2>nul
( >"!DATI!\prova.tmp" echo prova ) 2>nul || goto semplice
del "!DATI!\prova.tmp" 2>nul
for %%B in (msedge.exe chrome.exe) do for %%R in (HKLM HKCU) do (
  reg query "%%R\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\%%B" >nul 2>&1 && (start "" %%B --app="!URL!" --user-data-dir="!DATI!\%%~nB" --no-first-run --no-default-browser-check --disable-background-mode & exit /b 0)
)
:semplice
start "" "!QUI!calendari\index.html"
exit /b 0
:estrai
echo.
echo  Prima estrai tutta la cartella dallo zip: tasto destro sullo zip, "Estrai tutto".
echo  Poi apri di nuovo questo file dalla cartella estratta.
echo.
pause
exit /b 1

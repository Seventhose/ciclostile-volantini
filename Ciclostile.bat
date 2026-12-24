@echo off
rem Apre Ciclostile in una finestra sua, con Edge o Chrome. Se mancano, usa il browser predefinito.
setlocal DisableDelayedExpansion
set "QUI=%~dp0"
set "URL=file:///%QUI:\=/%app/index.html"
for %%B in (msedge.exe chrome.exe) do for %%R in (HKLM HKCU) do (
  reg query "%%R\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\%%B" >nul 2>&1 && (start "" %%B --app="%URL%" & exit /b 0)
)
start "" "%~dp0app\index.html"

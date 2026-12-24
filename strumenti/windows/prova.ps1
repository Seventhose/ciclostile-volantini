# Prova su un Windows vero lo zip portatile e l'eseguibile: li apre come con un doppio clic, sposta la cartella, usa l'app. Uso: pwsh prova.ps1 <zip> <exe> <cartella per le foto>
param([Parameter(Mandatory)][string]$Zip, [Parameter(Mandatory)][string]$Exe, [Parameter(Mandatory)][string]$Foto)
$ErrorActionPreference = 'Stop'; $script:male = 0; $qui = $PSScriptRoot; [Console]::OutputEncoding = [Text.Encoding]::UTF8
function Esito([string]$nome, [bool]$bene, $extra = '') { if ($bene) { Write-Host "✓ $nome" } else { Write-Host "✗ $nome  $extra"; $script:male++ } }
function Scatta([string]$nome) {
  try { Add-Type -AssemblyName System.Windows.Forms, System.Drawing; $r = [Windows.Forms.Screen]::PrimaryScreen.Bounds; $b = [Drawing.Bitmap]::new($r.Width, $r.Height); $g = [Drawing.Graphics]::FromImage($b); $g.CopyFromScreen($r.Location, [Drawing.Point]::Empty, $r.Size); $b.Save((Join-Path $Foto "$nome.png")); $g.Dispose(); $b.Dispose() } catch { Write-Host "  foto $nome non riuscita: $_" }
}
# solo i processi del browser che usano la cartella dei dati di questa prova
function Finestre([string]$dati) { Get-CimInstance Win32_Process -Filter "Name='msedge.exe' OR Name='chrome.exe'" | Where-Object { $_.CommandLine -and $_.CommandLine.Contains("$dati\") } }
function Prova-Apri([string]$file, [string]$dati, [string]$titolo, [string]$nome, [string]$opzione = '') {
  $o = @{ FilePath = $file; WorkingDirectory = $env:WINDIR }; if ($opzione) { $o.ArgumentList = $opzione }; $t = Get-Date; Start-Process @o
  if ($nome -eq 'exe-prima') { Start-Sleep 2; Scatta 'exe-preparo' }
  $f = $null; for ($i = 0; $i -lt 40 -and -not $f; $i++) { Start-Sleep 1; $f = Finestre $dati | ForEach-Object { Get-Process -Id $_.ProcessId -ErrorAction SilentlyContinue } | Where-Object { $_.MainWindowTitle -like "*$titolo*" } | Select-Object -First 1 }
  $s = [int]((Get-Date) - $t).TotalSeconds; Start-Sleep 4; Scatta $nome
  Esito "$nome apre la finestra «$titolo» ($s s)" ([bool]$f) ((Finestre $dati | Select-Object -First 1).CommandLine)
  if ($f) { Write-Host "  $($f.ProcessName): $($f.MainWindowTitle)"; [void]$f.CloseMainWindow() }
  for ($i = 0; $i -lt 20 -and (Finestre $dati); $i++) { Start-Sleep 1 }
  $resta = @(Finestre $dati); Esito "$nome, chiusa la finestra non resta niente acceso" ($resta.Count -eq 0) "$($resta.Count) processi"
  $resta | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep 2
}
function Nodo([string[]]$a) { node @a | Out-Host; if ($LASTEXITCODE) { $script:male++ } }
New-Item -ItemType Directory -Force $Foto | Out-Null; $Foto = (Resolve-Path $Foto).Path
$base = Join-Path $env:RUNNER_TEMP 'prova'; New-Item -ItemType Directory $base | Out-Null
$env:CHROME = (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\msedge.exe').'(default)'; Write-Host "$((Get-CimInstance Win32_OperatingSystem).Caption), Edge $((Get-Item $env:CHROME).VersionInfo.ProductVersion)"

Write-Host '— Zip portatile'
$prima = Join-Path $base 'Chiavetta (1) & co 100% #2!'; Expand-Archive -LiteralPath $Zip -DestinationPath $prima; $C = Join-Path $prima 'Ciclostile'; $D = Join-Path $C 'Dati'
Esito 'lo zip si estrae' (Test-Path -LiteralPath (Join-Path $C 'app\index.html'))
Prova-Apri (Join-Path $C 'Ciclostile.bat') $D 'Ciclostile' 'zip-volantini'
Esito 'nasce la cartella Dati' (Test-Path -LiteralPath (Join-Path $D 'msedge'))
Prova-Apri (Join-Path $C 'Calendari.bat') $D 'Calendari ortodossi' 'zip-calendari'
Nodo (Join-Path $qui 'prova-dati.mjs'), 'scrivi', $C, $D
Nodo (Join-Path $qui 'prova-dati.mjs'), 'leggi', $C, $D
$dopo = Join-Path $base 'Però Niccolò àèì!'; New-Item -ItemType Directory $dopo | Out-Null; Move-Item -LiteralPath $C -Destination $dopo; $C = Join-Path $dopo 'Ciclostile'
Nodo (Join-Path $qui 'prova-dati.mjs'), 'leggi', $C, (Join-Path $C 'Dati')
Prova-Apri (Join-Path $C 'Ciclostile.bat') (Join-Path $C 'Dati') 'Ciclostile' 'zip-accento'
$solo = Join-Path $base 'solo'; New-Item -ItemType Directory $solo | Out-Null; Copy-Item -LiteralPath (Join-Path $C 'Ciclostile.bat') $solo
$t = 'x' | & (Join-Path $solo 'Ciclostile.bat') | Out-String; Esito 'da dentro lo zip avvisa di estrarre' ($LASTEXITCODE -eq 1 -and $t -match 'estrai tutta la cartella') $t

Write-Host '— Eseguibile'
$casa = Join-Path $base 'Però #2 (1) & co 100%'; New-Item -ItemType Directory $casa | Out-Null; Copy-Item -LiteralPath $Exe $casa; $E = Join-Path $casa (Split-Path $Exe -Leaf); $D = Join-Path $casa 'Ciclostile-Dati'
Prova-Apri $E $D 'Ciclostile' 'exe-prima'
$P = @(Get-ChildItem -LiteralPath $D -Directory -Filter 'programma-*'); Esito 'il programma è estratto una volta sola' ($P.Count -eq 1) ($P.Name -join ' ')
$n = @(Get-ChildItem -LiteralPath $C -Recurse -File | Where-Object { -not $_.FullName.StartsWith((Join-Path $C 'Dati') + '\') -and $_.Extension -ne '.bat' -and $_.Name -ne 'LEGGIMI.txt' }).Count; $m = @(Get-ChildItem -LiteralPath $P[0].FullName -Recurse -File).Count; Esito "ci sono tutti i file ($m)" ($n -eq $m) $n
New-Item -ItemType Directory (Join-Path $D 'programma-0.9.0-vecchio') | Out-Null
Nodo (Join-Path $qui 'prova-dati.mjs'), 'scrivi', $P[0].FullName, $D
Nodo (Join-Path $qui 'prova-dati.mjs'), 'leggi', $P[0].FullName, $D
$via = Join-Path $base 'via'; Move-Item -LiteralPath $casa -Destination $via; $E = Join-Path $via (Split-Path $Exe -Leaf); $D = Join-Path $via 'Ciclostile-Dati'
Prova-Apri $E $D 'Ciclostile' 'exe-dopo'
Prova-Apri $E $D 'Calendari ortodossi' 'exe-calendari' '--calendari'
$P = Join-Path $D $P[0].Name; Nodo (Join-Path $qui 'prova-dati.mjs'), 'leggi', $P, $D

Write-Host '— L''app con Edge'
Copy-Item (Join-Path $qui '..\prova-app.mjs') (Join-Path $P 'strumenti'); Nodo (Join-Path $P 'strumenti\prova-app.mjs'), $Foto
Write-Host "$script:male problemi"; exit [int]($script:male -gt 0)

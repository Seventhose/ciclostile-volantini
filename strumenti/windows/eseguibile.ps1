# Fa Ciclostile-<versione>-windows.exe dallo zip portatile, col compilatore C# che c'è già in Windows. Uso: pwsh eseguibile.ps1 <zip> <cartella di uscita>
param([Parameter(Mandatory)][string]$Zip, [Parameter(Mandatory)][string]$Uscita)
$ErrorActionPreference = 'Stop'; $qui = $PSScriptRoot; $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if ((Split-Path $Zip -Leaf) -notmatch '^Ciclostile-(\d+\.\d+\.\d+)-windows-portatile\.zip$') { throw 'Serve lo zip fatto da portatile-windows.sh' }
$versione = $Matches[1]; $impronta = (Get-FileHash $Zip -Algorithm SHA256).Hash.Substring(0, 12).ToLower(); New-Item -ItemType Directory -Force $Uscita | Out-Null
$T = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid()); New-Item -ItemType Directory $T | Out-Null; $cs = Join-Path $T 'Ciclostile.cs'; $exe = Join-Path (Resolve-Path $Uscita) "Ciclostile-$versione-windows.exe"
try {
  (Get-Content -Raw (Join-Path $qui 'Ciclostile.cs')).Replace('@VERSIONE@', $versione).Replace('@IMPRONTA@', $impronta) | Set-Content -Encoding utf8 $cs
  & $csc /nologo /codepage:65001 /target:winexe /platform:anycpu /optimize+ /warnaserror+ "/out:$exe" "/win32icon:$qui\Ciclostile.ico" "/win32manifest:$qui\Ciclostile.manifest" "/resource:$Zip,programma.zip" /r:System.IO.Compression.dll /r:System.Windows.Forms.dll /r:System.Drawing.dll $cs
  if ($LASTEXITCODE) { throw 'La compilazione non è riuscita' }
} finally { Remove-Item -Recurse -Force $T }
"$exe  $([Math]::Round((Get-Item $exe).Length / 1MB)) MB"

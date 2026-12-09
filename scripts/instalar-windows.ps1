# Instala Lab Animaciones en Windows: copia app/ a $env:USERPROFILE\LabAnimaciones\app y crea acceso directo en el Escritorio.
# Uso: npm run instalar:windows   (o)   powershell -ExecutionPolicy Bypass -File scripts\instalar-windows.ps1
$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$origenApp = Join-Path $raiz 'app'
$destino = Join-Path $env:USERPROFILE 'LabAnimaciones'
$destinoApp = Join-Path $destino 'app'
$icono = Join-Path $destinoApp 'icon.ico'

if (-not (Test-Path $icono)) {
  if (Get-Command node.exe -ErrorAction SilentlyContinue) {
    & node.exe (Join-Path $raiz 'scripts\generar-icono.mjs')
  }
}

New-Item -ItemType Directory -Path $destino -Force | Out-Null
if (Test-Path $destinoApp) {
  Remove-Item -Path $destinoApp -Recurse -Force
}
Copy-Item -Path $origenApp -Destination $destinoApp -Recurse -Force

$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
$chrome = Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'
$navegador = if (Test-Path $edge) { $edge } elseif (Test-Path $chrome) { $chrome } else { $null }

if (-not $navegador) {
  throw 'No se encontro Microsoft Edge ni Google Chrome para abrir la ventana independiente.'
}

$urlApp = 'file:///' + (($destinoApp + '\index.html') -replace '\\', '/')
$perfil = Join-Path $destino 'profile'
$escritorio = [Environment]::GetFolderPath('Desktop')
$lnk = Join-Path $escritorio 'Lab Animaciones.lnk'

$shell = New-Object -ComObject WScript.Shell
$s = $shell.CreateShortcut($lnk)
$s.TargetPath = $navegador
$s.Arguments = "--app=`"$urlApp`" --user-data-dir=`"$perfil`" --window-size=1440,900"
$s.WorkingDirectory = $destino
$s.IconLocation = "$icono,0"
$s.Description = 'Lab Animaciones - 100 niveles offline'
$s.Save()

Write-Host "Instalado en $destinoApp"
Write-Host "Acceso directo creado: $lnk"

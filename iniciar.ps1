$ErrorActionPreference = 'Stop'
$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$indexHtml = Join-Path $raiz 'app\index.html'
$urlApp = 'file:///' + ($indexHtml -replace '\\', '/')
$perfil = Join-Path $raiz 'profile'

$edge = Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'
$chrome = Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'
$electron = Join-Path $raiz 'node_modules\electron\dist\electron.exe'

if (Test-Path $electron) {
  Start-Process -FilePath $electron -ArgumentList "`"$raiz`"" -WorkingDirectory $raiz
} elseif (Test-Path $edge) {
  Start-Process -FilePath $edge -ArgumentList "--app=`"$urlApp`" --user-data-dir=`"$perfil`" --window-size=1440,900" -WorkingDirectory $raiz
} elseif (Test-Path $chrome) {
  Start-Process -FilePath $chrome -ArgumentList "--app=`"$urlApp`" --user-data-dir=`"$perfil`" --window-size=1440,900" -WorkingDirectory $raiz
} else {
  Start-Process $indexHtml
}

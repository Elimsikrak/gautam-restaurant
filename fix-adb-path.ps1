# Fix adb PATH on Windows
# - Detect common adb locations
# - Add the platform-tools directory to the current session PATH and print instructions

$ErrorActionPreference = 'Stop'

$candidateDirs = @(
  'C:\\platform-tools',
  'C:\\Android\\platform-tools'
)

$found = $false
foreach ($dir in $candidateDirs) {
  $adb = Join-Path $dir 'adb.exe'
  if (Test-Path $adb) {
    $found = $true
    Write-Host "FOUND: $adb" -ForegroundColor Green

    # Add to current session PATH
    if (-not ($env:Path.Split(';') -contains $dir)) {
      $env:Path = $env:Path + ';' + $dir
    }

    # Also try to persist for the current user
    $userPath = [Environment]::GetEnvironmentVariable('Path','User')
    if ($userPath -notmatch [Regex]::Escape($dir)) {
      [Environment]::SetEnvironmentVariable('Path', ($userPath.TrimEnd(';') + ';' + $dir), 'User')
      Write-Host "Persisted to User PATH: $dir" -ForegroundColor Yellow
      Write-Host "Close and reopen VSCode/PowerShell to take effect." -ForegroundColor Yellow
    }

    # Verify
    & adb --version
    exit 0
  }
}

if (-not $found) {
  Write-Host "adb.exe not found in common locations." -ForegroundColor Red
  Write-Host "Expected one of:" -ForegroundColor Red
  foreach ($dir in $candidateDirs) { Write-Host (' - ' + $dir) -ForegroundColor Red }
  Write-Host "Next step: install Platform Tools and extract to one of these folders (or edit this script)." -ForegroundColor Red
  exit 1
}


$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$siteUrl = "http://127.0.0.1:5000/"
$healthUrl = "$siteUrl" + "api/health"

function Test-SmartHealthGuide {
  try {
    $health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 2
    return $health.status -eq "online" -and $health.database_ready -eq $true
  } catch {
    return $false
  }
}

if (Test-SmartHealthGuide) {
  Start-Process -FilePath $siteUrl
  exit 0
}

$python = $null
$pythonArgs = @("-u", "app.py")
$venvPython = Join-Path $projectRoot ".venv\Scripts\python.exe"
if (Test-Path -LiteralPath $venvPython) {
  try {
    & $venvPython --version *> $null
    if ($LASTEXITCODE -eq 0) { $python = $venvPython }
  } catch {
    $python = $null
  }
}

$pythonCommand = Get-Command python.exe -ErrorAction SilentlyContinue
if (-not $python -and $pythonCommand) {
  try {
    & $pythonCommand.Source --version *> $null
    if ($LASTEXITCODE -eq 0) { $python = $pythonCommand.Source }
  } catch {
    $python = $null
  }
}

if (-not $python) {
  $launcher = Get-Command py.exe -ErrorAction SilentlyContinue
  if ($launcher) {
    try {
      & $launcher.Source -3 --version *> $null
      if ($LASTEXITCODE -eq 0) {
        $python = $launcher.Source
        $pythonArgs = @("-3", "-u", "app.py")
      }
    } catch {
      $python = $null
    }
  }
}

if (-not $python) {
  throw "Python 3 was not found. Install Python, run 'pip install -r requirements.txt', then start the website again."
}

$logPath = Join-Path $env:TEMP "smart-health-guide-backend.log"
$errorLogPath = Join-Path $env:TEMP "smart-health-guide-backend-error.log"
Start-Process -FilePath $python -ArgumentList $pythonArgs -WorkingDirectory $projectRoot -WindowStyle Hidden -RedirectStandardOutput $logPath -RedirectStandardError $errorLogPath

for ($attempt = 0; $attempt -lt 120; $attempt++) {
  Start-Sleep -Seconds 1
  if (Test-SmartHealthGuide) {
    Start-Process -FilePath $siteUrl
    exit 0
  }
}

if (Test-Path -LiteralPath $errorLogPath) {
  $startupError = (Get-Content -LiteralPath $errorLogPath -Tail 12) -join [Environment]::NewLine
  if ($startupError) {
    throw "Smart Health Guide failed to start. Check Python dependencies with 'pip install -r requirements.txt'. Startup output: $startupError"
  }
}

throw "Smart Health Guide did not start at $siteUrl. Check Python dependencies and whether port 5000 is already in use."

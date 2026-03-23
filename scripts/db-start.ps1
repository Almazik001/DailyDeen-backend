$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path $PSScriptRoot -Parent
$dataDir = Join-Path $projectRoot '.pgdata'
$passwordFile = Join-Path $projectRoot '.pg-password.txt'
$pidFile = Join-Path $dataDir 'codex-postgres.pid'
$stdoutLog = Join-Path $dataDir 'server.stdout.log'
$stderrLog = Join-Path $dataDir 'server.stderr.log'
$port = 5440
$binDir = & (Join-Path $PSScriptRoot 'find-postgres-bin.ps1')
$postgres = Join-Path $binDir 'postgres.exe'
$pgIsReady = Join-Path $binDir 'pg_isready.exe'
$psql = Join-Path $binDir 'psql.exe'
$createdb = Join-Path $binDir 'createdb.exe'

if (-not (Test-Path $dataDir)) {
  & (Join-Path $PSScriptRoot 'db-init.ps1')
}

$env:PGPASSWORD = 'dailydeen'

& $pgIsReady -h 'localhost' -p $port -U 'dailydeen' -d 'postgres' | Out-Null
if ($LASTEXITCODE -eq 0) {
  Write-Output "Local PostgreSQL is already running on port $port"
}
else {
  $process = Start-Process `
    -FilePath $postgres `
    -ArgumentList @('-D', $dataDir, '-p', "$port") `
    -RedirectStandardOutput $stdoutLog `
    -RedirectStandardError $stderrLog `
    -PassThru

  Set-Content -Path $pidFile -Value $process.Id

  $ready = $false
  for ($attempt = 0; $attempt -lt 60; $attempt++) {
    Start-Sleep -Seconds 1

    if ($process.HasExited) {
      throw "Local PostgreSQL exited early. See $stderrLog"
    }

    & $pgIsReady -h 'localhost' -p $port -U 'dailydeen' -d 'postgres' | Out-Null
    if ($LASTEXITCODE -eq 0) {
      $ready = $true
      break
    }
  }

  if (-not $ready) {
    throw "Local PostgreSQL did not become ready on port $port. See $stderrLog"
  }
}

$dbExists = & $psql -w -h 'localhost' -p $port -U 'dailydeen' -d 'postgres' -tAc "SELECT 1 FROM pg_database WHERE datname='dailydeen';"
if (($dbExists | Out-String).Trim() -ne '1') {
  & $createdb -w -h 'localhost' -p $port -U 'dailydeen' 'dailydeen'
  if ($LASTEXITCODE -ne 0) {
    throw 'Failed to create database dailydeen.'
  }
}

Write-Output "Local PostgreSQL is ready on port $port"

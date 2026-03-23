$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path $PSScriptRoot -Parent
$dataDir = Join-Path $projectRoot '.pgdata'
$passwordFile = Join-Path $projectRoot '.pg-password.txt'
$binDir = & (Join-Path $PSScriptRoot 'find-postgres-bin.ps1')
$initdb = Join-Path $binDir 'initdb.exe'

if (Test-Path $dataDir) {
  Write-Output "Local PostgreSQL cluster already exists at $dataDir"
  exit 0
}

Set-Content -Path $passwordFile -Value 'dailydeen' -NoNewline

try {
  & $initdb `
    -D $dataDir `
    -U 'dailydeen' `
    -A 'scram-sha-256' `
    --pwfile=$passwordFile `
    --locale-provider='icu' `
    --icu-locale='en-US' `
    -E 'UTF8'

  if ($LASTEXITCODE -ne 0) {
    throw "initdb failed with exit code $LASTEXITCODE"
  }
}
finally {
  if (Test-Path $passwordFile) {
    Remove-Item $passwordFile -Force
  }
}

Write-Output "Local PostgreSQL cluster initialized at $dataDir"

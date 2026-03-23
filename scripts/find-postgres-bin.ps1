$ErrorActionPreference = 'Stop'

if ($env:POSTGRES_BIN) {
  $candidate = Join-Path $env:POSTGRES_BIN 'postgres.exe'
  if (Test-Path $candidate) {
    Write-Output $env:POSTGRES_BIN
    return
  }
}

$postgresCommand = Get-Command postgres.exe -ErrorAction SilentlyContinue | Select-Object -First 1
if ($postgresCommand) {
  Write-Output (Split-Path $postgresCommand.Source -Parent)
  return
}

$searchRoots = @(
  (Join-Path $env:ProgramFiles 'PostgreSQL'),
  (Join-Path ${env:ProgramFiles(x86)} 'PostgreSQL')
) | Where-Object { $_ -and (Test-Path $_) }

$binDirs = foreach ($root in $searchRoots) {
  Get-ChildItem $root -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -match '^\d+$' } |
    Sort-Object { [int] $_.Name } -Descending |
    ForEach-Object {
      $binDir = Join-Path $_.FullName 'bin'
      if (Test-Path (Join-Path $binDir 'postgres.exe')) {
        $binDir
      }
    }
}

if (-not $binDirs) {
  throw 'PostgreSQL binaries were not found. Install PostgreSQL or set POSTGRES_BIN.'
}

Write-Output ($binDirs | Select-Object -First 1)

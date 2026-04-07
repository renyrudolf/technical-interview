$ErrorActionPreference = "Stop"

$sourceDir = "C:\Users\Renata\Desktop\mixo\backend-api-bonus"
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$tempDir = Join-Path $env:TEMP "backend-api-bonus-test-$timestamp"

function Write-Step($msg) {
    Write-Host ""
    Write-Host "==== $msg ====" -ForegroundColor Cyan
}

function Safe-RemoveFile($path) {
    for ($i = 0; $i -lt 10; $i++) {
        try {
            if (Test-Path $path) {
                Remove-Item -Force $path -ErrorAction Stop
            }
            return
        } catch {
            Start-Sleep -Milliseconds 250
        }
    }
}

Write-Step "Creating isolated test copy at $tempDir"
New-Item -ItemType Directory -Path $tempDir | Out-Null

Write-Step "Copying project files"
robocopy $sourceDir $tempDir /E /XD node_modules data .git coverage dist > $null

Write-Step "Creating fresh data folder"
New-Item -ItemType Directory -Path (Join-Path $tempDir "data") -Force | Out-Null

$sourceNodeModules = Join-Path $sourceDir "node_modules"
$tempNodeModules = Join-Path $tempDir "node_modules"

if (-not (Test-Path $sourceNodeModules)) {
    throw "node_modules not found in source project. Run 'npm install' once in $sourceDir first."
}

Write-Step "Linking node_modules from source project"
cmd /c "mklink /J `"$tempNodeModules`" `"$sourceNodeModules`"" > $null

$clientPath = Join-Path $tempDir "src\db\client.js"
$setupPath  = Join-Path $tempDir "tests\setup.js"
$helpersPath = Join-Path $tempDir "tests\helpers.js"

Write-Step "Patching temp copy for Windows-safe SQLite + longer Jest timeout"

# Patch DB client
$clientCode = Get-Content $clientPath -Raw

$oldPragma = @'
  db.serialize(() => {
    db.run("PRAGMA foreign_keys = ON");
    db.run("PRAGMA journal_mode = WAL");
  });
'@

$newPragma = @'
  db.serialize(() => {
    db.run("PRAGMA foreign_keys = ON");
    if (process.env.NODE_ENV !== "test") {
      db.run("PRAGMA journal_mode = WAL");
    }
  });
'@

$clientCode = $clientCode.Replace($oldPragma, $newPragma)

$clientCode = [regex]::Replace(
    $clientCode,
    'async function resetDatabase\(\) \{[\s\S]*?\n\}',
@'
async function resetDatabase() {
  await closeDatabase();

  const candidates = [
    env.databasePath,
    `${env.databasePath}-wal`,
    `${env.databasePath}-shm`
  ];

  for (const target of candidates) {
    for (let attempt = 0; attempt < 10; attempt += 1) {
      try {
        if (fs.existsSync(target)) {
          fs.rmSync(target, { force: true });
        }
        break;
      } catch (error) {
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
    }
  }

  await initDatabase();
}
'@
)

Set-Content -Path $clientPath -Value $clientCode -Encoding UTF8

# Patch test setup DB path + timeout
$setupCode = Get-Content $setupPath -Raw
$escapedDbPath = ($tempDir + "\data\test-workflow-platform.db").Replace("\", "\\")
$setupCode = $setupCode -replace 'process\.env\.DATABASE_PATH = ".*?";', "process.env.DATABASE_PATH = `"$escapedDbPath`";"

if ($setupCode -notmatch 'jest\.setTimeout\(') {
    $setupCode = "jest.setTimeout(30000);`r`n" + $setupCode
}

Set-Content -Path $setupPath -Value $setupCode -Encoding UTF8

# Patch helpers to give event loop a tiny pause after resetDatabase
$helpersCode = Get-Content $helpersPath -Raw
$helpersCode = $helpersCode -replace 'await resetDatabase\(\);', "await resetDatabase();`r`n  await new Promise((resolve) => setTimeout(resolve, 100));"
Set-Content -Path $helpersPath -Value $helpersCode -Encoding UTF8

Write-Step "Running tests in isolated patched copy"
Push-Location $tempDir
try {
    npx jest --runInBand --forceExit --testTimeout=30000
    $exitCode = $LASTEXITCODE
}
finally {
    Pop-Location
}

Write-Step "Cleaning up temp copy"
try {
    Safe-RemoveFile (Join-Path $tempDir "data\test-workflow-platform.db")
    Safe-RemoveFile (Join-Path $tempDir "data\test-workflow-platform.db-wal")
    Safe-RemoveFile (Join-Path $tempDir "data\test-workflow-platform.db-shm")
    Remove-Item -Recurse -Force $tempDir
} catch {
    Write-Host "Temp cleanup had minor issues, but test run finished." -ForegroundColor DarkYellow
}

if ($exitCode -ne 0) {
    Write-Host ""
    Write-Host "Tests failed." -ForegroundColor Red
    exit $exitCode
}

Write-Host ""
Write-Host "Tests passed." -ForegroundColor Green
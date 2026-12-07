# Izmir Fly VIP Transfer - cleanup and check script. Run it by double-clicking fix-and-check.bat
$ErrorActionPreference = "Continue"
Set-Location -Path $PSScriptRoot

function Say($msg, $color = "White") { Write-Host $msg -ForegroundColor $color }

Say "=== 1/5 Checking folder ===" Cyan
if (-not (Test-Path "package.json")) { Say "package.json not found. Put this file in the project folder." Red; Read-Host "Press Enter to close"; exit 1 }
Say "OK: project folder found." Green

Say "`n=== 2/5 Removing old leftover files ===" Cyan
$old = @(
  "src\app\api\places",
  "src\lib\maps.ts", "src\lib\cache.ts", "src\lib\presets.ts", "src\lib\pricing-defaults.ts",
  "src\components\PlaceInput.tsx", "src\components\RouteMap.tsx", "src\components\RouteLoader.tsx",
  ".next"
)
foreach ($p in $old) {
  if (Test-Path $p) { Remove-Item -Recurse -Force $p; Say ("Deleted: " + $p) Yellow }
}
$stale = @()
if (Test-Path "src") {
  $stale = Get-ChildItem -Path "src" -Recurse -Include *.ts, *.tsx | Select-String -Pattern "distanceKm|mapsErrorResponse|@/lib/maps" -List | ForEach-Object { $_.Path }
}
if ($stale.Count -gt 0) {
  Say "`nPROBLEM: these files are still the OLD version (they use distance / Google code):" Red
  $stale | ForEach-Object { Say ("  " + $_) Red }
  Say "Fix: delete the whole 'src' folder, then copy the 'src' folder from the newest zip in its place. Then run this again." Red
} else {
  Say "OK: no old code found in src." Green
}

Say "`n=== 3/5 Checking .env and database ===" Cyan
if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Say "No .env found, so I created one from .env.example (local Docker database)." Yellow
}
$envText = Get-Content ".env" -Raw
$m = [regex]::Match($envText, 'DATABASE_URL="?postgres(?:ql)?://[^@]+@([^:/]+):(\d+)')
if ($m.Success) {
  $dbHost = $m.Groups[1].Value
  $dbPort = [int]$m.Groups[2].Value
  Say ("Database host: " + $dbHost + "  port: " + $dbPort)
  $r = Test-NetConnection -ComputerName $dbHost -Port $dbPort -WarningAction SilentlyContinue
  if ($r.TcpTestSucceeded) { Say "OK: the database can be reached." Green }
  elseif ($dbHost -eq "localhost") { Say "Cannot reach local database. Open Docker Desktop and run: docker compose up -d" Red }
  else { Say "CANNOT reach the database from this PC. Try the phone hotspot, or the Session pooler (port 5432) string from Supabase." Red }
} else {
  Say "Could not read DATABASE_URL from .env. Check that the line exists." Red
}

Say "`n=== 4/5 Installing packages (can take a few minutes) ===" Cyan
npm install

Say "`n=== 5/5 Type check ===" Cyan
$out = npx tsc --noEmit 2>&1
if ($LASTEXITCODE -eq 0) {
  Say "OK: no code errors." Green
} else {
  Say "Code errors found. First lines:" Red
  $out | Select-Object -First 25 | ForEach-Object { Say $_ Red }
  $out | Out-File -FilePath "check-result.txt" -Encoding utf8
  Say "`nFull list saved in check-result.txt - send that file to Claude." Yellow
}

Say "`nDone." Cyan
Read-Host "Press Enter to close"

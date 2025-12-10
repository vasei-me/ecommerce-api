Write-Host "Stopping all Node.js processes..." -ForegroundColor Yellow
$nodeProcesses = Get-Process node -ErrorAction SilentlyContinue
$tsNodeProcesses = Get-Process ts-node-dev -ErrorAction SilentlyContinue

if ($nodeProcesses) {
    Write-Host "Found $($nodeProcesses.Count) Node.js process(es)" -ForegroundColor Cyan
    $nodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
    Write-Host "✅ Node.js processes stopped" -ForegroundColor Green
} else {
    Write-Host "No Node.js processes found" -ForegroundColor Green
}

if ($tsNodeProcesses) {
    Write-Host "Found $($tsNodeProcesses.Count) ts-node-dev process(es)" -ForegroundColor Cyan
    $tsNodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
    Write-Host "✅ ts-node-dev processes stopped" -ForegroundColor Green
} else {
    Write-Host "No ts-node-dev processes found" -ForegroundColor Green
}

Write-Host "`nChecking port 3000, 4000, 5000..." -ForegroundColor Yellow
$ports = @(3000, 4000, 5000)

foreach ($port in $ports) {
    $connection = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($connection) {
        Write-Host "Port $port is in use by PID $($connection.OwningProcess)" -ForegroundColor Red
        Stop-Process -Id $connection.OwningProcess -Force -ErrorAction SilentlyContinue
        Write-Host "✅ Process on port $port stopped" -ForegroundColor Green
    } else {
        Write-Host "Port $port is free" -ForegroundColor Green
    }
}

Write-Host "`n🎯 Now you can start the server:" -ForegroundColor Cyan
Write-Host "npx ts-node-dev src/index.ts" -ForegroundColor White -BackgroundColor DarkBlue

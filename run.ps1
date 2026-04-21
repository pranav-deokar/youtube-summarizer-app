# YouTube Summarizer - Run Script (Windows)

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  Starting YouTube Summarizer...                       ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

if (-not (Test-Path "server/.env")) {
    Write-Host "ERROR: server/.env not found!" -ForegroundColor Red
    Write-Host "Run setup first: .\setup.ps1" -ForegroundColor Yellow
    exit 1
}

Write-Host "Starting backend server on port 5000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command", "cd '$PWD\server'; npm start"
Start-Sleep -Seconds 3

Write-Host "Starting frontend server on port 3000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit -Command", "cd '$PWD\client'; npm start"

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  Services Starting!                                   ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend:  http://localhost:3000" -ForegroundColor Yellow
Write-Host "Backend:   http://localhost:5000" -ForegroundColor Gray
Write-Host ""
Write-Host "The app will open in your browser shortly..." -ForegroundColor Cyan
Write-Host ""

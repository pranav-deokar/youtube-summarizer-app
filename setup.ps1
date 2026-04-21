# YouTube Summarizer - Automated Setup Script (Windows)

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🎬 YouTube Summarizer - Setup Script (Windows)       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found! Install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "Node.js found: $(node -v)" -ForegroundColor Green
Write-Host ""

# Setup .env
Write-Host "Setting up configuration..." -ForegroundColor Yellow
if (-not (Test-Path "server/.env")) {
    if (Test-Path "server/.env.example") {
        Copy-Item "server/.env.example" "server/.env"
        Write-Host "Created server/.env" -ForegroundColor Green
        Write-Host "Edit server/.env with your credentials:" -ForegroundColor Yellow
        Write-Host "  - GROQ_API_KEY from console.groq.com" -ForegroundColor Gray
        Write-Host "  - MONGODB_URI for MongoDB connection" -ForegroundColor Gray
    }
    else {
        Write-Host ".env.example not found!" -ForegroundColor Red
        exit 1
    }
}
else {
    Write-Host "server/.env already exists" -ForegroundColor Green
}
Write-Host ""

# Backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
Push-Location server
if (-not (Test-Path "node_modules")) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "npm install failed!" -ForegroundColor Red
        Pop-Location
        exit 1
    }
}
Pop-Location
Write-Host "Backend ready" -ForegroundColor Green
Write-Host ""

# Frontend dependencies
Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
Push-Location client
if (-not (Test-Path "node_modules")) {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "npm install failed!" -ForegroundColor Red
        Pop-Location
        exit 1
    }
}
Pop-Location
Write-Host "Frontend ready" -ForegroundColor Green
Write-Host ""

Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  Setup Complete!                                      ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next: Edit server/.env, then run .\run.ps1" -ForegroundColor Green
Write-Host ""

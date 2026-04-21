# ============================================================================
# YOUTUBE SUMMARIZER - ONE-COMMAND STARTUP
# ============================================================================
# Run this after extracting the zip file. No configuration needed!
# Just execute: .\START.ps1
# ============================================================================

Clear-Host
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     🚀 YouTube Summarizer - Automated Startup             ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Function to check if a command exists
function CommandExists($command) {
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# ============================================================================
# STEP 1: Check Prerequisites
# ============================================================================
Write-Host "📋 STEP 1: Checking Prerequisites..." -ForegroundColor Yellow

if (-not (CommandExists node)) {
    Write-Host "❌ ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "   Install from: https://nodejs.org/en/download/" -ForegroundColor Gray
    exit 1
}
Write-Host "✅ Node.js found: $(node --version)" -ForegroundColor Green

if (-not (CommandExists npm)) {
    Write-Host "❌ ERROR: npm is not installed!" -ForegroundColor Red
    exit 1
}
Write-Host "✅ npm found: $(npm --version)" -ForegroundColor Green

# Check MongoDB
$mongoService = Get-Service MongoDB -ErrorAction SilentlyContinue
if ($mongoService -and $mongoService.Status -eq "Running") {
    Write-Host "✅ MongoDB Service is running" -ForegroundColor Green
} else {
    Write-Host "⚠️  WARNING: MongoDB Service not found or not running!" -ForegroundColor Yellow
    Write-Host "    Install MongoDB from: https://www.mongodb.com/try/download/community" -ForegroundColor Gray
    Write-Host "    Or ensure MongoDB is running on your system" -ForegroundColor Gray
    Write-Host ""
    Write-Host "    Continuing anyway... (bookmarks/notes may not work)" -ForegroundColor Yellow
}
Write-Host ""

# ============================================================================
# STEP 2: Setup Backend Dependencies
# ============================================================================
Write-Host "📦 STEP 2: Setting up Backend Server..." -ForegroundColor Yellow

if (-not (Test-Path "server/node_modules")) {
    Write-Host "   Installing backend dependencies..." -ForegroundColor Gray
    Push-Location server
    npm install --silent
    Pop-Location
    Write-Host "   ✅ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ✅ Backend dependencies already installed" -ForegroundColor Green
}

# Create .env from template if it doesn't exist
if (-not (Test-Path "server/.env")) {
    Write-Host "   Creating .env configuration file..." -ForegroundColor Gray
    if (Test-Path "server/.env.example") {
        Copy-Item "server/.env.example" "server/.env"
        Write-Host "   ⚠️  IMPORTANT: Edit server/.env with your credentials:" -ForegroundColor Yellow
        Write-Host "      - GROQ_API_KEY: Get from https://console.groq.com/" -ForegroundColor Gray
        Write-Host "      - MONGODB_URI: Get from MongoDB Atlas" -ForegroundColor Gray
        Write-Host ""
    }
}
Write-Host ""

# ============================================================================
# STEP 3: Setup Frontend Dependencies
# ============================================================================
Write-Host "📦 STEP 3: Setting up Frontend Client..." -ForegroundColor Yellow

if (-not (Test-Path "client/node_modules")) {
    Write-Host "   Installing frontend dependencies..." -ForegroundColor Gray
    Push-Location client
    npm install --silent
    Pop-Location
    Write-Host "   ✅ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "   ✅ Frontend dependencies already installed" -ForegroundColor Green
}
Write-Host ""

# ============================================================================
# STEP 4: Start Backend Server
# ============================================================================
Write-Host "🔧 STEP 4: Starting Backend Server..." -ForegroundColor Yellow

$backendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\server'; npm start" `
    -PassThru -WindowStyle Normal
Write-Host "✅ Backend server starting in new window (port 5000)..." -ForegroundColor Green
Write-Host ""

# Wait for backend to initialize
Start-Sleep -Seconds 3

# ============================================================================
# STEP 5: Start Frontend Server
# ============================================================================
Write-Host "🎨 STEP 5: Starting Frontend Server..." -ForegroundColor Yellow

$frontendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\client'; npm start" `
    -PassThru -WindowStyle Normal
Write-Host "✅ Frontend server starting in new window (port 3000)..." -ForegroundColor Green
Write-Host ""

# ============================================================================
# SUCCESS MESSAGE
# ============================================================================
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║              ✅ EVERYTHING IS RUNNING!                    ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Open your browser and go to:" -ForegroundColor Cyan
Write-Host "   👉 http://localhost:3000" -ForegroundColor White -BackgroundColor DarkCyan
Write-Host ""
Write-Host "📚 What you can do:" -ForegroundColor Cyan
Write-Host "   • Paste YouTube URL and click '✨ Summarize'" -ForegroundColor Gray
Write-Host "   • View AI-generated summary, key points, timestamps" -ForegroundColor Gray
Write-Host "   • Translate to 10+ languages" -ForegroundColor Gray
Write-Host "   • Ask questions about the video" -ForegroundColor Gray
Write-Host "   • Bookmark and save notes" -ForegroundColor Gray
Write-Host ""
Write-Host "🔧 Backend Server:    http://localhost:5000" -ForegroundColor Gray
Write-Host "🎨 Frontend Server:   http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "⏹️  To stop: Press Ctrl+C in each terminal window" -ForegroundColor Yellow
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Gray
Write-Host "Enjoy summarizing videos! 🎉" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Gray

#!/bin/bash

# ============================================================================
# YOUTUBE SUMMARIZER - ONE-COMMAND STARTUP
# ============================================================================
# Run this after extracting the zip file. No configuration needed!
# Just execute: bash START.sh
# ============================================================================

clear

echo "╔════════════════════════════════════════════════════════════╗"
echo "║     🚀 YouTube Summarizer - Automated Startup             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# ============================================================================
# STEP 1: Check Prerequisites
# ============================================================================
echo "📋 STEP 1: Checking Prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed!"
    echo "   Install from: https://nodejs.org/en/download/"
    exit 1
fi
echo "✅ Node.js found: $(node --version)"

if ! command -v npm &> /dev/null; then
    echo "❌ ERROR: npm is not installed!"
    exit 1
fi
echo "✅ npm found: $(npm --version)"

# Check MongoDB
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB found: $(mongod --version)"
else
    echo "⚠️  WARNING: MongoDB not found!"
    echo "    Install MongoDB from: https://www.mongodb.com/try/download/community"
    echo "    Or install via Homebrew: brew install mongodb-community"
    echo ""
    echo "    Continuing anyway... (bookmarks/notes may not work)"
fi
echo ""

# ============================================================================
# STEP 2: Setup Backend Dependencies
# ============================================================================
echo "📦 STEP 2: Setting up Backend Server..."

if [ ! -d "server/node_modules" ]; then
    echo "   Installing backend dependencies..."
    cd server
    npm install --silent
    cd ..
    echo "   ✅ Backend dependencies installed"
else
    echo "   ✅ Backend dependencies already installed"
fi

# Create .env from template if it doesn't exist
if [ ! -f "server/.env" ]; then
    echo "   Creating .env configuration file..."
    if [ -f "server/.env.example" ]; then
        cp "server/.env.example" "server/.env"
        echo "   ⚠️  IMPORTANT: Edit server/.env with your credentials:"
        echo "      - GROQ_API_KEY: Get from https://console.groq.com/"
        echo "      - MONGODB_URI: Get from MongoDB Atlas"
        echo ""
    fi
fi
echo ""

# ============================================================================
# STEP 3: Setup Frontend Dependencies
# ============================================================================
echo "📦 STEP 3: Setting up Frontend Client..."

if [ ! -d "client/node_modules" ]; then
    echo "   Installing frontend dependencies..."
    cd client
    npm install --silent
    cd ..
    echo "   ✅ Frontend dependencies installed"
else
    echo "   ✅ Frontend dependencies already installed"
fi
echo ""

# ============================================================================
# STEP 4: Start Backend Server
# ============================================================================
echo "🔧 STEP 4: Starting Backend Server..."

cd server
npm start &
BACKEND_PID=$!
cd ..
echo "✅ Backend server starting (port 5000)..."
echo ""

# Wait for backend to initialize
sleep 3

# ============================================================================
# STEP 5: Start Frontend Server
# ============================================================================
echo "🎨 STEP 5: Starting Frontend Server..."

cd client
npm start &
FRONTEND_PID=$!
cd ..
echo "✅ Frontend server starting (port 3000)..."
echo ""

# ============================================================================
# SUCCESS MESSAGE
# ============================================================================
echo "╔════════════════════════════════════════════════════════════╗"
echo "║              ✅ EVERYTHING IS RUNNING!                    ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "🌐 Open your browser and go to:"
echo "   👉 http://localhost:3000"
echo ""
echo "📚 What you can do:"
echo "   • Paste YouTube URL and click '✨ Summarize'"
echo "   • View AI-generated summary, key points, timestamps"
echo "   • Translate to 10+ languages"
echo "   • Ask questions about the video"
echo "   • Bookmark and save notes"
echo ""
echo "🔧 Backend Server:    http://localhost:5000"
echo "🎨 Frontend Server:   http://localhost:3000"
echo ""
echo "⏹️  To stop: Press Ctrl+C and run: kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo "═══════════════════════════════════════════════════════════"
echo "Enjoy summarizing videos! 🎉"
echo "═══════════════════════════════════════════════════════════"
echo ""

# Keep script running
wait

#!/bin/bash
# YouTube Summarizer - Run Script (Mac/Linux)
# Run with: bash run.sh

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║  🚀 YouTube Summarizer - Starting Application          ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if .env exists
if [ ! -f "server/.env" ]; then
    echo "✗ Error: server/.env not found!"
    echo "Run setup first: bash setup.sh"
    exit 1
fi

echo "✓ Configuration found"
echo ""

echo "Starting services..."
echo ""

# Function to kill all processes on exit
cleanup() {
    echo ""
    echo "Stopping services..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    echo "✓ Services stopped"
}

trap cleanup EXIT

# Start backend
echo "📦 Starting Backend Server (Port 5000)..."
cd server
npm start &
BACKEND_PID=$!
cd ..
sleep 3

# Start frontend
echo "🎨 Starting Frontend Server (Port 3000)..."
cd client
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║  ✅ Services Started!                                 ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

echo "🎯 Access your application:"
echo "   Frontend:  http://localhost:3000  ← Open this in your browser"
echo "   Backend:   http://localhost:5000"
echo ""

echo "💡 Tips:"
echo "   • Check browser console (F12) for frontend errors"
echo "   • Check terminal output for API errors"
echo "   • Press Ctrl+C to stop all services"
echo ""

# Wait for both processes
wait

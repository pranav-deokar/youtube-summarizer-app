#!/bin/bash
# YouTube Summarizer - Automated Setup Script (Mac/Linux)
# Run with: bash setup.sh

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║  🎬 YouTube Summarizer - Setup Script (Mac/Linux)     ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check for Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "✗ Node.js not found! Please install from https://nodejs.org/"
    exit 1
fi
echo "✓ Node.js found: $(node -v)"
echo ""

# Check for .env file
echo "✓ Checking environment configuration..."
if [ ! -f "server/.env" ]; then
    if [ -f "server/.env.example" ]; then
        cp "server/.env.example" "server/.env"
        echo "✓ Created server/.env from .env.example"
        echo "⚠️  Please edit server/.env with your API keys:"
        echo "   - GROQ_API_KEY: Get from https://console.groq.com/"
        echo "   - MONGODB_URI: Local or MongoDB Atlas connection string"
    else
        echo "✗ .env.example not found!"
        exit 1
    fi
else
    echo "✓ server/.env already exists"
fi
echo ""

# Install backend dependencies
echo "✓ Installing backend dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "✗ Backend npm install failed!"
        cd ..
        exit 1
    fi
fi
cd ..
echo "✓ Backend dependencies ready"
echo ""

# Install frontend dependencies
echo "✓ Installing frontend dependencies..."
cd client
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -ne 0 ]; then
        echo "✗ Frontend npm install failed!"
        cd ..
        exit 1
    fi
fi
cd ..
echo "✓ Frontend dependencies ready"
echo ""

echo "╔════════════════════════════════════════════════════════╗"
echo "║  ✅ Setup Complete!                                   ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

echo "📋 Next Steps:"
echo "1. Edit your credentials in: server/.env"
echo ""
echo "2. Start MongoDB (if using local):"
echo "   - Mac: brew services start mongodb-community"
echo "   - Linux: systemctl start mongod"
echo "   - OR use MongoDB Atlas (cloud)"
echo ""
echo "3. Run the project using:"
echo "   bash run.sh  (Mac/Linux)"
echo ""
echo "🚀 That's it! Your app will run on http://localhost:3000"
echo ""

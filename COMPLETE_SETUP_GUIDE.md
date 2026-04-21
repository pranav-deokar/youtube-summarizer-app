# 🎬 YouTube Summarizer - Complete Setup & Run Guide

> **Everything you need to get this project running in 10 minutes!**

---

## 📋 Table of Contents

- [Quick Start (TL;DR)](#quick-start-tldr)
- [Prerequisites](#prerequisites)
- [Step-by-Step Setup](#step-by-step-setup)
- [How to Run](#how-to-run)
- [Troubleshooting](#troubleshooting)
- [Project Structure](#project-structure)
- [Credentials Required](#credentials-required)

---

## 🚀 Quick Start (TL;DR)

**For Windows:**
```bash
.\setup.ps1
# Edit server/.env with your API keys
.\run.ps1
# Open http://localhost:3000 in browser
```

**For Mac/Linux:**
```bash
bash setup.sh
# Edit server/.env with your API keys
bash run.sh
# Open http://localhost:3000 in browser
```

---

## 📦 Prerequisites

Before you start, ensure you have installed:

### 1. **Node.js (v16+)**
   - Download: https://nodejs.org/
   - Verify: `node -v` in terminal
   
### 2. **MongoDB (Choose One)**
   - **Option A - Local:** Download from https://www.mongodb.com/try/download/community
   - **Option B - Cloud:** Free MongoDB Atlas at https://www.mongodb.com/cloud/atlas
   
### 3. **API Keys**
   - **Groq API Key** (Free): https://console.groq.com/
   - **Alternative - Gemini API Key**: https://makersuite.google.com/app/apikey

### 4. **Code Editor**
   - VS Code recommended: https://code.visualstudio.com/

---

## 🛠️ Step-by-Step Setup

### **Step 1: Prepare MongoDB**

#### Option A: Local MongoDB
1. Install MongoDB Community from https://www.mongodb.com/try/download/community
2. **Windows**: MongoDB runs automatically after installation
3. **Mac**: `brew services start mongodb-community`
4. **Linux**: `systemctl start mongod`

#### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project and cluster (select M0 Free tier)
4. Click "Connect" → "Connect Your Application"
5. Copy the connection string
6. Example format: `mongodb+srv://username:password@cluster.mongodb.net/youtube-summarizer?retryWrites=true&w=majority`

### **Step 2: Get API Keys**

#### Groq API Key (Recommended)
1. Visit https://console.groq.com/
2. Sign up (free)
3. Create an API key
4. Copy it (you'll use this in Step 4)

#### Alternative - Gemini API Key
1. Visit https://makersuite.google.com/app/apikey
2. Click "Create API Key"
3. Copy it (you'll use this in Step 4)

### **Step 3: Clone/Extract Project**

```bash
# If you have the ZIP file:
unzip youtube-summarizer.zip
cd youtube-summarizer

# If you have Git:
git clone <repository-url>
cd youtube-summarizer
```

### **Step 4: Run Setup Script**

#### **Windows (PowerShell):**
```powershell
# Open PowerShell as Administrator, then:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

#### **Mac/Linux (Terminal):**
```bash
bash setup.sh
```

**What this does:**
- ✅ Checks Node.js installation
- ✅ Creates `.env` file from `.env.example`
- ✅ Installs backend dependencies
- ✅ Installs frontend dependencies

### **Step 5: Configure Environment**

Edit `server/.env` file:

```env
# Essential - Get from Groq console or Gemini
GROQ_API_KEY=your_api_key_here

# MongoDB connection
# Local: mongodb://localhost:27017/youtube-summarizer
# Atlas: mongodb+srv://username:password@cluster.mongodb.net/youtube-summarizer?retryWrites=true&w=majority
MONGODB_URI=your_mongodb_uri_here

# Server Port
PORT=5000
```

---

## 🚀 How to Run

### **Windows (PowerShell):**
```powershell
.\run.ps1
```

### **Mac/Linux (Terminal):**
```bash
bash run.sh
```

### **Manual Method (All Platforms):**

**Terminal 1 - Backend:**
```bash
cd server
npm start
# You'll see: 🚀 YouTube Summarizer API running on port 5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
# Automatically opens http://localhost:3000
```

---

## ✅ Verify It's Working

1. **Frontend loads:** http://localhost:3000 ✓
2. **Backend responds:** http://localhost:5000 ✓
3. **MongoDB connected:** Check backend terminal for "✅ Connected to MongoDB"

### **Test the App:**

1. Paste a YouTube URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
2. Click "✨ Summarize"
3. Wait 5-10 seconds
4. You should see summary, key points, timestamps! 🎉

---

## 🔧 Troubleshooting

### **"Port 5000 already in use"**
```bash
# Kill the process on that port
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000
```

### **"MongoDB connection failed"**
- Check MONGODB_URI in `.env`
- Verify MongoDB is running
- Try cloud MongoDB Atlas instead

### **"API key invalid"**
- Verify you copied the key correctly
- Check GROQ_API_KEY format
- Get a new key from console.groq.com

### **"npm ERR! ERESOLVE unable to resolve dependency"**
```bash
cd client
npm install --legacy-peer-deps
```

### **"Cannot find module 'youtube-transcript'"**
```bash
cd server
npm install --save youtube-transcript
```

### **Frontend shows blank page**
- Check browser console (F12 → Console tab)
- Ensure backend is running on port 5000
- Check browser network tab for failed requests

---

## 📁 Project Structure

```
youtube-summarizer/
├── server/
│   ├── server.js              # Express API (300+ lines)
│   ├── .env                   # Your credentials (CREATE THIS)
│   ├── .env.example           # Template
│   ├── package.json           # Dependencies
│   └── README.md              # API docs
│
├── client/
│   ├── src/
│   │   ├── App.js            # Main React component
│   │   ├── components/       # React components
│   │   ├── App.css           # Styles
│   │   └── index.css         # Tailwind CSS
│   ├── package.json          # Dependencies
│   └── README.md             # Frontend docs
│
├── setup.ps1                  # Windows setup script
├── setup.sh                   # Mac/Linux setup script
├── run.ps1                    # Windows run script
├── run.sh                     # Mac/Linux run script
└── README.md                  # This file
```

---

## 🔐 Credentials Required

### **Essential:**
| Credential | Where to Get | How to Use |
|-----------|-------------|----------|
| Groq API Key | https://console.groq.com/ | Paste in server/.env |
| MongoDB URI | Local or https://www.mongodb.com/cloud/atlas | Paste in server/.env |

### **Optional:**
| Credential | Where to Get | How to Use |
|-----------|-------------|----------|
| Gemini API Key | https://makersuite.google.com/app/apikey | Alternative to Groq |
| OpenAI API Key | https://platform.openai.com/api-keys | For extended features |

---

## 🌐 Database Operations

### **Automatic (Background):**
- ✅ Video history saved
- ✅ Bookmarks stored
- ✅ Personal notes saved
- ✅ Auto-loaded on dashboard

### **Manual Operations:**
- You can view everything in the Dashboard tab
- All data persists in MongoDB

---

## 🐛 Debug Mode

### **Check Backend Logs:**
```bash
# Terminal showing backend server
# Look for ✓ and ✗ indicators
```

### **Check Frontend Errors:**
```bash
# Press F12 in browser
# Go to Console tab
# Look for red error messages
```

### **Enable Verbose Logging:**
Edit `server/server.js` and add:
```javascript
console.log("Debug info:", variable);
```

---

## 📦 What's Included

### **Frontend Features:**
- ✅ Paste YouTube URL
- ✅ AI-powered summary (Groq/Gemini)
- ✅ 5-7 key points extraction
- ✅ Important timestamps
- ✅ Difficulty level detection
- ✅ Topic classification
- ✅ Multi-language translation
- ✅ Q&A system
- ✅ Bookmark management
- ✅ Personal notes
- ✅ Dashboard view
- ✅ Responsive design

### **Backend Features:**
- ✅ Express.js API
- ✅ MongoDB integration
- ✅ YouTube metadata extraction
- ✅ Transcript fetching
- ✅ AI integration (Groq/Gemini)
- ✅ Error handling
- ✅ CORS enabled
- ✅ Database persistence

---

## 🚀 Next Steps After Setup

### **To Add Features:**
1. Edit `server/server.js` for backend changes
2. Edit `client/src/App.js` or components for frontend
3. Restart the servers (`Ctrl+C` then run again)

### **To Deploy:**
- Backend: Deploy `server/` to Heroku, Railway, or Render
- Frontend: Deploy `client/build` to Vercel, Netlify
- Database: Use MongoDB Atlas (already cloud-based)

### **Production Checklist:**
- [ ] Remove real API keys from `.env`
- [ ] Use environment variables
- [ ] Enable HTTPS
- [ ] Setup rate limiting
- [ ] Add authentication
- [ ] Setup CI/CD pipeline

---

## 💬 Support

If you encounter issues:

1. Check [Troubleshooting](#troubleshooting) section
2. Review logs (see [Debug Mode](#debug-mode))
3. Verify all [Credentials Required](#credentials-required)
4. Check that MongoDB is running
5. Ensure Node.js v16+ is installed

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 You're All Set!

**Remember:** Just run `setup.ps1` (or `setup.sh`) once, then use `run.ps1` (or `run.sh`) to start your app! 🚀

Happy summarizing! 🎬

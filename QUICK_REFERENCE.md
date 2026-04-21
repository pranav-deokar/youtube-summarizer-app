# ⚡ YouTube Summarizer - Quick Reference

## 📋 One-Time Setup (First Time Only)

### **Windows:**
```powershell
# Open PowerShell as Admin
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

### **Mac/Linux:**
```bash
bash setup.sh
```

**What happens:**
- ✓ Checks Node.js
- ✓ Creates .env file
- ✓ Installs dependencies
- ✓ Ready to configure

---

## 🔑 Step 2: Add Your Credentials

### **Edit `server/.env` file:**

**Option A - Groq API (Recommended):**
```env
GROQ_API_KEY=gsk_your_key_from_console_groq_com_here
MONGODB_URI=mongodb://localhost:27017/youtube-summarizer
PORT=5000
```

**Option B - Gemini API:**
```env
GROQ_API_KEY=your_gemini_key_here
MONGODB_URI=mongodb://localhost:27017/youtube-summarizer
PORT=5000
```

**Option C - MongoDB Atlas (Cloud):**
```env
GROQ_API_KEY=gsk_your_key_here
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/youtube-summarizer?retryWrites=true&w=majority
PORT=5000
```

---

## 🚀 Step 3: Start the App

### **Windows:**
```powershell
.\run.ps1
```

### **Mac/Linux:**
```bash
bash run.sh
```

**Wait for messages:**
- ✅ Backend: "🚀 YouTube Summarizer API running on port 5000"
- ✅ Frontend: Opens http://localhost:3000 automatically

---

## ✅ Verify It Works

1. Browser shows app at http://localhost:3000
2. Paste YouTube URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ
3. Click "✨ Summarize"
4. Wait 5-10 seconds
5. See summary, key points, timestamps 🎉

---

## 🎯 Features Available

| Feature | How to Use |
|---------|-----------|
| Summary | Click "✨ Summarize" on any URL |
| Key Points | View "🎯 Key Points" tab |
| Timestamps | View "⏱️ Timestamps" tab |
| Translate | View "🌍 Translate" tab, pick language |
| Q&A | View "❓ Q&A" tab, ask questions |
| Bookmark | Click "📌 Bookmark" button |
| Save Notes | Click "📝 Save Note" button |
| Dashboard | Click "📚 Dashboard" tab |

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| **Port 5000 in use** | Kill process: `taskkill /PID <PID> /F` |
| **MongoDB error** | Start MongoDB or use MongoDB Atlas |
| **Blank page** | Open DevTools (F12), check Console tab |
| **API key error** | Get new key from console.groq.com |
| **npm errors** | Run `npm install --legacy-peer-deps` |

---

## 📁 Directory Structure

```
youtube-summarizer/
├── setup.ps1/setup.sh      ← Run first
├── run.ps1/run.sh          ← Run after setup
├── server/
│   ├── .env               ← You edit this
│   ├── .env.example       ← Template
│   └── server.js          ← API code
├── client/
│   └── src/
│       └── App.js         ← UI code
└── [guides & docs]
```

---

## 🌐 Credentials to Get

| What | Where | Format |
|------|-------|--------|
| Groq API Key | console.groq.com | `gsk_...` |
| MongoDB Local | Install locally | `mongodb://localhost:27017/youtube-summarizer` |
| MongoDB Cloud | atlas.mongodb.com | `mongodb+srv://user:pass@...` |

---

## 🔄 Normal Usage

**Every time you want to use the app:**

### **Windows:**
```powershell
.\run.ps1
# Open http://localhost:3000
```

### **Mac/Linux:**
```bash
bash run.sh
# Opens http://localhost:3000 automatically
```

---

## 🛑 Stop the App

Press `Ctrl+C` in the terminal windows

---

## ✨ That's It!

1. Setup once: `setup.ps1` or `bash setup.sh`
2. Edit `.env` with credentials
3. Run: `run.ps1` or `bash run.sh`
4. Open http://localhost:3000
5. Start summarizing! 🎬

---

## 📞 Quick Checks

- [ ] Node.js installed? `node -v`
- [ ] MongoDB running? Check mongo shell
- [ ] .env file created? Check `server/.env`
- [ ] API key in .env? Check it's not empty
- [ ] Port 5000 free? Check `netstat -ano | findstr :5000`
- [ ] Port 3000 free? Check `netstat -ano | findstr :3000`

---

**Version:** 1.0  
**Status:** ✅ Production Ready  
**Time to Setup:** 5 minutes  
**Time to First Run:** 2 minutes  
**Complexity:** Easy 🟢

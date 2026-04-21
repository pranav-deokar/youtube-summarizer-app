# 🎬 YouTube Summarizer - Full Stack Application

> **AI-powered YouTube video summarization with MongoDB database, multi-language translation, and Q&A system**

![Status](https://img.shields.io/badge/Status-Production%20Ready-green)
![Node](https://img.shields.io/badge/Node.js-v16+-blue)
![React](https://img.shields.io/badge/React-19+-blue)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## 🚀 Quick Start

### **Windows:**
```bash
.\setup.ps1        # One-time setup
.\run.ps1          # Start the app
# Open http://localhost:3000
```

### **Mac/Linux:**
```bash
bash setup.sh      # One-time setup
bash run.sh        # Start the app
# Open http://localhost:3000
```

---

## ✨ Features

### **Core Features** ✅
- 🎯 **Paste & Summarize** - Paste any YouTube URL and get AI summary
- 📝 **Smart Summaries** - 2-3 sentence concise summaries
- 📌 **Key Points** - 5-7 most important bullet points
- ⏱️ **Timestamps** - Important topic timestamps
- 📊 **Difficulty Level** - Auto-detect Beginner/Intermediate/Advanced
- 🏷️ **Topic Detection** - Auto-categorize video content

### **Advanced Features** 🚀
- 🌍 **Translation** - Translate to 10+ languages (Spanish, French, German, Japanese, Chinese, Hindi, Portuguese, Russian, Korean, Arabic)
- ❓ **Q&A System** - Ask questions about video content and get AI-powered answers
- 📌 **Bookmarks** - Save videos with thumbnails for later
- 📝 **Personal Notes** - Add custom notes and annotations
- 📚 **Dashboard** - View all bookmarks and notes in one place
- 💾 **Auto-Save** - Everything automatically saves to database
- 🎨 **Beautiful UI** - Modern dark theme with glassmorphism effects

---

## 🛠️ Tech Stack

### **Frontend**
- React 19 - Modern UI library
- Tailwind CSS 3 - Beautiful styling
- Axios - HTTP client
- ES6+ JavaScript

### **Backend**
- Node.js + Express - Fast API server
- MongoDB - Document database (local or Atlas)
- Mongoose - ODM for MongoDB
- Groq/Gemini API - AI text generation
- YouTube Transcript API - Extract transcripts
- CORS enabled - Cross-origin requests

### **Deployment Ready**
- Docker support ready
- Environment-based configuration
- Security best practices implemented
- Error handling throughout

---

## 📋 Prerequisites

### **Required:**
1. **Node.js v16+** - https://nodejs.org/
2. **MongoDB** - https://www.mongodb.com/
   - Local installation OR
   - Cloud (MongoDB Atlas) - Free tier available
3. **API Key** - One of:
   - Groq: https://console.groq.com/
   - Google Gemini: https://makersuite.google.com/app/apikey

### **Recommended:**
- VS Code - Code editor
- Postman - API testing (optional)
- Git - Version control (optional)

---

## 📦 Installation

### **Step 1: Clone or Extract Project**
```bash
# If downloaded as ZIP
unzip youtube-summarizer.zip
cd youtube-summarizer

# If using Git
git clone <repo-url>
cd youtube-summarizer
```

### **Step 2: Run Setup Script**

**Windows (PowerShell as Admin):**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup.ps1
```

**Mac/Linux (Terminal):**
```bash
bash setup.sh
```

### **Step 3: Configure Credentials**

Edit `server/.env`:
```env
# Get from https://console.groq.com/
GROQ_API_KEY=gsk_your_key_here

# MongoDB connection
# Local: mongodb://localhost:27017/youtube-summarizer
# Cloud: mongodb+srv://user:pass@cluster.mongodb.net/youtube-summarizer?retryWrites=true&w=majority
MONGODB_URI=mongodb://localhost:27017/youtube-summarizer

PORT=5000
```

### **Step 4: Start Services**

**Windows:**
```powershell
.\run.ps1
```

**Mac/Linux:**
```bash
bash run.sh
```

**Manual Method (All Platforms):**
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm start
```

### **Step 5: Access Application**
Open browser: **http://localhost:3000** ✨

---

## 🎯 How to Use

### **Summarize a Video:**
1. Paste YouTube URL in the input field
2. Click "✨ Summarize"
3. Wait 5-10 seconds
4. View results across multiple tabs

### **Available Tabs:**
- 📊 **Summary** - Concise overview of the video
- 🎯 **Key Points** - 5-7 main bullet points
- ⏱️ **Timestamps** - Important topic timestamps
- 🌍 **Translate** - Translate summary to other languages
- ❓ **Q&A** - Ask questions about the video

### **Save Your Work:**
- 📌 **Bookmark** - Click to save video
- 📝 **Save Note** - Add personal annotations
- 📚 **Dashboard** - View all saved items

---

## 📊 Database Schema

### **Videos Collection**
```javascript
{
  videoId: String,
  title: String,
  transcript: String,
  summary: String,
  keyPoints: [String],
  timestamps: [{time: String, topic: String}],
  difficultyLevel: String,
  topic: String,
  userId: String,
  createdAt: Date
}
```

### **Notes Collection**
```javascript
{
  videoId: String,
  title: String,
  summary: String,
  keyPoints: [String],
  userNotes: String,
  userId: String,
  createdAt: Date
}
```

### **Bookmarks Collection**
```javascript
{
  videoId: String,
  title: String,
  thumbnail: String,
  url: String,
  userId: String,
  createdAt: Date
}
```

---

## 🔌 API Endpoints

### **Summarization**
```bash
POST /api/summarize
Body: { url: String, userId: String }
Returns: { summary, keyPoints, timestamps, difficultyLevel, topic, thumbnail }
```

### **Q&A**
```bash
POST /api/qa
Body: { summary: String, keyPoints: Array, question: String }
Returns: { question, answer }
```

### **Translation**
```bash
POST /api/translate
Body: { text: String, language: String }
Returns: { original, translated, language }
```

### **Bookmarks**
```bash
POST /api/bookmarks
GET /api/bookmarks/:userId
```

### **Notes**
```bash
POST /api/notes
GET /api/notes/:userId
```

---

## 🐛 Troubleshooting

### **Problem: "Port 5000 already in use"**
```bash
# Find process using port 5000
# Windows: netstat -ano | findstr :5000
# Mac/Linux: lsof -i :5000

# Kill the process
# Windows: taskkill /PID <PID> /F
# Mac/Linux: kill -9 <PID>
```

### **Problem: "MongoDB connection failed"**
- Verify MongoDB is running
- Check MONGODB_URI format in `.env`
- Try MongoDB Atlas (cloud) instead

### **Problem: "API key error"**
- Verify key is copied correctly (no spaces)
- Get a new key from console.groq.com
- Check key hasn't expired

### **Problem: "npm ERR! ERESOLVE unable to resolve dependency"**
```bash
cd client
npm install --legacy-peer-deps
```

### **Problem: Frontend shows blank page**
- Open browser DevTools (F12)
- Check Console tab for errors
- Verify backend is running
- Check Network tab for failed requests

### **Problem: "Cannot find module 'youtube-transcript'"**
```bash
cd server
npm install --save youtube-transcript
```

---

## 📁 Project Structure

```
youtube-summarizer/
│
├── 📄 COMPLETE_SETUP_GUIDE.md      ← Detailed setup instructions
├── 📄 README.md                    ← This file
├── 📄 QUICKSTART.md                ← 5-minute quick start
├── 📄 SETUP_GUIDE.md               ← Step-by-step guide
├── 📄 PROJECT_SUMMARY.md           ← Project overview
├── 📄 FRONTEND_GUIDE.md            ← Frontend documentation
│
├── 🔧 setup.ps1                    ← Windows setup automation
├── 🔧 setup.sh                     ← Mac/Linux setup automation
├── 🔧 run.ps1                      ← Windows run script
├── 🔧 run.sh                       ← Mac/Linux run script
├── 📝 .env.example                 ← Environment template
├── 📝 .gitignore                   ← Git ignore rules
│
├── 🔧 server/
│   ├── server.js                   ← Express API (300+ lines)
│   ├── .env                        ← Your credentials (CREATE THIS)
│   ├── .env.example                ← Template
│   ├── package.json                ← Backend dependencies
│   ├── package-lock.json
│   ├── node_modules/               ← Auto-generated
│   └── README.md                   ← API documentation
│
├── 🎨 client/
│   ├── src/
│   │   ├── App.js                  ← Main React component
│   │   ├── App.css                 ← App styles
│   │   ├── index.js                ← React entry point
│   │   ├── index.css               ← Global + Tailwind CSS
│   │   ├── components/
│   │   │   ├── URLInput.js         ← URL input component
│   │   │   ├── ResultDisplay.js    ← Results display
│   │   │   ├── Dashboard.js        ← Dashboard view
│   │   │   ├── TranslatePanel.js   ← Translation feature
│   │   │   └── QAPanel.js          ← Q&A feature
│   │   ├── setupTests.js
│   │   ├── reportWebVitals.js
│   │   └── App.test.js
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   ├── package.json                ← Frontend dependencies
│   ├── package-lock.json
│   ├── tailwind.config.js          ← Tailwind configuration
│   ├── postcss.config.js           ← PostCSS configuration
│   ├── node_modules/               ← Auto-generated
│   └── README.md                   ← Frontend documentation
│
└── 📚 node_modules/                ← Auto-generated (gitignored)
```

---

## 🔐 Security

### **Best Practices Implemented:**
- ✅ Environment variables for sensitive data
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error handling
- ✅ Database connection pooling
- ✅ .gitignore for secrets

### **Security Checklist:**
- [ ] Never commit `.env` file
- [ ] Use strong MongoDB passwords
- [ ] Keep API keys private
- [ ] Rotate keys periodically
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication

---

## 🚀 Deployment

### **Backend Deployment (Heroku/Railway/Render):**
```bash
# Push to GitHub first
git push origin main

# Deploy using platform's CLI or dashboard
# Set environment variables in platform
```

### **Frontend Deployment (Vercel/Netlify):**
```bash
# Option 1: Direct from GitHub
# Connect repo in Vercel/Netlify dashboard

# Option 2: Manual build and deploy
cd client
npm run build
# Upload build/ folder to hosting
```

### **Database Deployment:**
- Already handled by MongoDB Atlas (cloud)
- No server deployment needed for database

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Docs](https://docs.mongodb.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Groq API](https://console.groq.com/docs)

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🎉 Success Checklist

After setup, verify:
- [ ] Both setup scripts run without errors
- [ ] `.env` file created with valid credentials
- [ ] Backend starts on port 5000
- [ ] Frontend starts on port 3000
- [ ] App loads in browser
- [ ] Can paste YouTube URL
- [ ] Summary generates successfully
- [ ] Bookmarks save to database
- [ ] Notes persist in database

---

## 📞 Support & Troubleshooting

### **Getting Help:**
1. Check [Troubleshooting](#troubleshooting) section
2. Review terminal output for specific errors
3. Check browser console (F12)
4. Verify all prerequisites installed
5. Try running setup again

### **Common Issues & Solutions:**
| Issue | Solution |
|-------|----------|
| Port already in use | Kill process on port 5000 |
| MongoDB error | Start MongoDB or use Atlas |
| API key invalid | Get new key from console |
| npm install fails | Try `npm install --legacy-peer-deps` |
| Blank frontend | Check backend is running |

---

## 🎬 Ready to Start?

```bash
# Windows
.\setup.ps1
.\run.ps1

# Mac/Linux
bash setup.sh
bash run.sh

# Open http://localhost:3000 in your browser 🚀
```

**That's it! You're all set!** 🎉

---

**Last Updated:** 2024  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

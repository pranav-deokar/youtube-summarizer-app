# 🚀 Installing YouTube Summarizer on a New System

Follow this guide if you're setting up this project on a **completely new computer**.

---

## 📋 STEP 1: Install Prerequisites (One-Time)

### On Windows
1. **Install Node.js**
   - Go to: https://nodejs.org/en/download/
   - Download LTS version
   - Run installer and follow prompts
   - Restart your computer
   
2. **Install MongoDB** 
   - Go to: https://www.mongodb.com/try/download/community
   - Download Community Edition
   - Run installer
   - Choose "Complete" installation
   - Check "Install MongoDB as a Windows Service"
   - Restart your computer

### On Mac
```bash
# Install Node.js
brew install node

# Install MongoDB
brew install mongodb-community
brew services start mongodb-community
```

### On Linux (Ubuntu/Debian)
```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

## ✅ STEP 2: Verify Installation

### Windows
Open PowerShell and run:
```powershell
node --version
npm --version
mongod --version
Get-Service MongoDB
```

### Mac/Linux
Open Terminal and run:
```bash
node --version
npm --version
mongod --version
```

All should show version numbers (like `v18.0.0`, `9.5.0`, etc.)

---

## 📦 STEP 3: Extract Project

1. Extract the zip file to your desired location
2. Remember where you extracted it

---

## 🎯 STEP 4: Run the Application

### Windows
1. Open **PowerShell**
2. Navigate to the extracted folder (e.g., `cd C:\Users\YourName\Downloads\youtube-summarizer`)
3. Run:
   ```powershell
   .\START.ps1
   ```

### Mac/Linux
1. Open **Terminal**
2. Navigate to the extracted folder
3. Run:
   ```bash
   bash START.sh
   ```

---

## ✨ STEP 5: Open in Browser

Once the scripts finish (you'll see "EVERYTHING IS RUNNING!"), open:

**👉 http://localhost:3000**

---

## 🎬 Start Using It!

1. Paste a YouTube URL (e.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ)
2. Click **"✨ Summarize"**
3. Wait for AI-powered summary, key points, timestamps
4. **Bookmark** videos you like
5. **Save notes** for future reference
6. **Translate** to other languages
7. **Ask Q&A** about the video

---

## ⏹️ Stopping the Application

Press **Ctrl+C** in each terminal window to stop the servers.

---

## ❓ Common Issues

| Issue | Solution |
|-------|----------|
| "Node.js not found" | Install from https://nodejs.org/ |
| "MongoDB not found" | Install from https://www.mongodb.com/try/download/community |
| "Port 5000 already in use" | Close other apps using port 5000 |
| "Port 3000 already in use" | Close other React apps |
| "Connection refused" | Ensure Node.js and MongoDB are properly installed |

---

## 💡 Tips

- **First time?** This takes about 10 minutes total (including downloads)
- **Already have Node.js/MongoDB?** Skip to STEP 3
- **Using cloud database?** Edit `server/.env` and add MongoDB Atlas URI
- **Need Groq API?** Get free key from https://console.groq.com/

---

## 🎉 You're Done!

The application is fully functional. Enjoy summarizing videos! 🚀

# 🚀 QUICK START - EXTRACT AND RUN

After extracting this project, follow these steps:

---

## 📋 **PREREQUISITES (One-Time Setup)**

Before running the startup script, ensure you have:

### 1️⃣ **Node.js** (v16 or higher)
- Download: https://nodejs.org/en/download/
- Verify: Open terminal and run `node --version`

### 2️⃣ **MongoDB** 
**Choose ONE option:**

#### Option A: Local MongoDB (Recommended)
- **Windows**: Download from https://www.mongodb.com/try/download/community
  - Run installer → Choose "Complete" → Enable "Install MongoDB as a Service"
  - Restart your computer
  - Verify: Open terminal and run `mongod --version`

- **Mac**: Install via Homebrew: `brew install mongodb-community`
  - Start service: `brew services start mongodb-community`

- **Linux**: Follow guide: https://docs.mongodb.com/manual/administration/install-on-linux/

#### Option B: MongoDB Atlas (Cloud - Free)
- Go to: https://www.mongodb.com/cloud/atlas
- Create free account
- Create cluster
- Get connection string
- Edit `server/.env` and paste your connection string in `MONGODB_URI`

---

## 🪟 **WINDOWS Users - RUN APPLICATION**

Once prerequisites are installed, open PowerShell in this folder and run:

```powershell
.\START.ps1
```

That's it! The script will:
- ✅ Check if Node.js is installed
- ✅ Check if MongoDB is running
- ✅ Install backend dependencies (if needed)
- ✅ Install frontend dependencies (if needed)
- ✅ Start the backend server (port 5000)
- ✅ Start the frontend server (port 3000)

Then open your browser: **http://localhost:3000**

---

## 🍎 **MAC Users - RUN APPLICATION**

Once prerequisites are installed, open Terminal in this folder and run:

```bash
bash START.sh
```

Then open your browser: **http://localhost:3000**

---

## 🐧 **LINUX Users - RUN APPLICATION**

Once prerequisites are installed, open Terminal in this folder and run:

```bash
bash START.sh
```

Then open your browser: **http://localhost:3000**

---

## ⚙️ Configuration (Optional - Only if Not Using Local MongoDB)

If you're using **MongoDB Atlas** (cloud) instead of local MongoDB:

1. Edit `server/.env` file
2. Replace `MONGODB_URI` with your Atlas connection string
3. Also set your `GROQ_API_KEY` from https://console.groq.com/

---

## 📝 What You'll Get

✨ AI-powered YouTube video summaries  
📌 Bookmark videos  
📝 Save personal notes  
🌍 Translate to 10+ languages  
❓ Ask questions about videos  

---

## ❌ Troubleshooting

**"MongoDB not found" or connection error**
- Ensure MongoDB is installed and running (see Prerequisites section)
- Windows: Check Services (Services.msc) - MongoDB should be running
- Mac/Linux: Run `brew services list` or equivalent

**"Node.js not found"**
- Install Node.js from https://nodejs.org/en/download/

**"Port 5000 already in use"**
- Close other applications using that port
- Or edit `server/.env` and change PORT value

**"Port 3000 already in use"**
- Close other React applications
- Or configure different port

**"MongoDB Atlas connection error"**
- Verify connection string in `server/.env`
- Check credentials are correct
- Whitelist your IP in MongoDB Atlas

---

## 🎯 First Time Setup Summary

For a **brand new system**, the complete process is:

1. **Install Node.js** from nodejs.org
2. **Install MongoDB** (Local or Atlas cloud)
3. **Extract this zip file**
4. **Open terminal in extracted folder**
5. **Run ONE command**:
   - Windows: `.\START.ps1`
   - Mac/Linux: `bash START.sh`
6. **Open browser**: http://localhost:3000
7. **Start summarizing videos!**

---

## 🎯 That's All!

Just follow these steps and the app runs perfectly. No additional configuration needed! 🎉

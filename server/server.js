import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ========== DATABASE SETUP ==========
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/youtube-summarizer";

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// ========== SCHEMAS ==========
const videoSchema = new mongoose.Schema({
  videoId: String,
  title: String,
  transcript: String,
  summary: String,
  keyPoints: [String],
  timestamps: [{ time: String, topic: String }],
  difficultyLevel: String,
  topic: String,
  createdAt: { type: Date, default: Date.now },
  userId: String,
});

const noteSchema = new mongoose.Schema({
  videoId: String,
  title: String,
  summary: String,
  keyPoints: [String],
  userNotes: String,
  createdAt: { type: Date, default: Date.now },
  userId: String,
});

const bookmarkSchema = new mongoose.Schema({
  videoId: String,
  title: String,
  thumbnail: String,
  url: String,
  createdAt: { type: Date, default: Date.now },
  userId: String,
});

const Video = mongoose.model("Video", videoSchema);
const Note = mongoose.model("Note", noteSchema);
const Bookmark = mongoose.model("Bookmark", bookmarkSchema);

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import os from "os";

// ========== UTILITIES ==========
function getVideoId(url) {
  const regex = /(?:v=|\/)([0-9A-Za-z_-]{11}).*/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

// Get video duration and metadata
async function getVideoDuration(videoId) {
  try {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    const command = `yt-dlp -j --skip-download "${url}" 2>nul`;
    
    try {
      const output = execSync(command, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
      const data = JSON.parse(output);
      return data.duration || 600; // Return duration in seconds, default to 10 mins
    } catch (e) {
      return 600; // Default 10 minutes
    }
  } catch (error) {
    return 600;
  }
}

// Fetch transcript using yt-dlp (reliable method)
async function tryGetTranscript(videoId) {
  const tempDir = path.join(os.tmpdir(), 'youtube-subs');
  
  try {
    // Create temp directory
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const url = `https://www.youtube.com/watch?v=${videoId}`;
    const outputTemplate = path.join(tempDir, '%(id)s.%(ext)s');
    
    // Use yt-dlp to fetch transcripts
    const command = `yt-dlp --write-sub --sub-format vtt --skip-download --output "${outputTemplate}" "${url}" 2>&1`;
    
    try {
      execSync(command, { encoding: 'utf-8', maxBuffer: 10 * 1024 * 1024 });
      console.log("✅ yt-dlp transcript extraction started for", videoId);
    } catch (cmdError) {
      console.log("yt-dlp extraction info:", cmdError.message?.substring(0, 100) || "");
    }

    // Wait a bit for file to be created
    await new Promise(r => setTimeout(r, 2000));

    // Try to find subtitle files
    const possibleFiles = [
      path.join(tempDir, `${videoId}.en.vtt`),
      path.join(tempDir, `${videoId}.vtt`),
    ];

    for (const subFile of possibleFiles) {
      if (fs.existsSync(subFile)) {
        try {
          const vttContent = fs.readFileSync(subFile, 'utf-8');
          // Parse VTT format - remove timestamps and formatting
          const lines = vttContent.split('\n');
          const transcript = lines
            .filter(line => !line.includes('-->') && !line.startsWith('WEBVTT') && line.trim())
            .map(line => line.trim())
            .join(' ')
            .trim();
          
          if (transcript.length > 50) {
            console.log("✅ Transcript found:", transcript.substring(0, 80));
            // Clean up
            try { fs.unlinkSync(subFile); } catch (e) {}
            return transcript;
          }
        } catch (e) {
          console.log("Error reading subtitle file:", e.message);
        }
      }
    }
    
    console.log("⚠️ No subtitle file found for", videoId);
    return null;
  } catch (error) {
    console.log("Transcript fetch error:", error.message);
    return null;
  }
}

import Groq from "groq-sdk";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function callGemini(prompt) {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
    });
    return response.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("Groq API Error:", error.message);
    throw new Error(error.message);
  }
}

// ========== ROUTES ==========

// Test endpoint
app.get("/", (req, res) => {
  res.json({ message: "YouTube Summarizer API running ✅" });
});

// Main summarize endpoint
app.post("/api/summarize", async (req, res) => {
  try {
    const { url, userId } = req.body;

    if (!url) return res.status(400).json({ error: "URL required" });

    const videoId = getVideoId(url);
    if (!videoId) return res.status(400).json({ error: "Invalid YouTube URL" });

    // Get video metadata
    const videoData = await axios.get(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    );

    const title = videoData.data.title;
    const thumbnail = videoData.data.thumbnail_url;

    // Get transcript
    let transcript = "";
    try {
      const transcriptData = await tryGetTranscript(videoId);
      if (transcriptData) {
        transcript = transcriptData;
      } else {
        transcript = title;
      }
    } catch (transcriptError) {
      console.log("Transcript not available, using title only");
      transcript = title;
    }

    // Generate summary
    const summaryPrompt = `Analyze this YouTube video and provide:
1. A concise 2-3 sentence summary
2. 5-7 key bullet points
3. Estimated difficulty level (Beginner/Intermediate/Advanced)
4. Main topic/category

Video Title: ${title}
Transcript: ${transcript.substring(0, 5000)}

Format your response as JSON with keys: summary, keyPoints (array), difficultyLevel, topic`;

    const summaryResponse = await callGemini(summaryPrompt);
    
    let parsedSummary = {
      summary: "Unable to generate summary",
      keyPoints: [],
      difficultyLevel: "Intermediate",
      topic: "General"
    };

    try {
      const jsonMatch = summaryResponse.match(/```json\s*([\s\S]*?)```/) || summaryResponse.match(/({[\s\S]*})/); 
      parsedSummary = JSON.parse(jsonMatch ? jsonMatch[1] : summaryResponse);
    } catch {
      parsedSummary.summary = summaryResponse;
    }

    // Get actual video duration
    const videoDuration = await getVideoDuration(videoId);
    
    // Generate timestamps from key points with actual video duration
    const timestamps = [];
    if (parsedSummary.keyPoints && parsedSummary.keyPoints.length > 0) {
      // Distribute timestamps evenly based on actual video duration
      const interval = Math.floor(videoDuration / (parsedSummary.keyPoints.length + 1));
      
      parsedSummary.keyPoints.forEach((point, idx) => {
        const seconds = (idx + 1) * interval;
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        timestamps.push({
          time: `${minutes}:${String(secs).padStart(2, '0')}`,
          topic: point.substring(0, 60)
        });
      });
    } else {
      // Fallback timestamps
      timestamps.push({
        time: "0:00",
        topic: "Introduction"
      });
      if (videoDuration > 300) {
        timestamps.push({
          time: `${Math.floor(videoDuration / 3 / 60)}:00`,
          topic: "Main Content"
        });
      }
      timestamps.push({
        time: `${Math.floor((videoDuration * 0.9) / 60)}:00`,
        topic: "Summary & Conclusion"
      });
    }

    // Save to database
    try {
      const newVideo = new Video({
        videoId,
        title,
        transcript,
        summary: parsedSummary.summary,
        keyPoints: parsedSummary.keyPoints,
        timestamps,
        difficultyLevel: parsedSummary.difficultyLevel,
        topic: parsedSummary.topic,
        userId: userId || "anonymous"
      });

      await newVideo.save();
      console.log("✅ Video saved to database");
    } catch (dbError) {
      console.warn("⚠️ Database save error (non-blocking):", dbError.message);
    }

    res.json({
      success: true,
      videoId,
      title,
      thumbnail,
      ...parsedSummary,
      timestamps
    });

  } catch (error) {
    console.error("Summarize Error:", error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get transcript endpoint
app.get("/api/transcript/:videoId", async (req, res) => {
  try {
    const { videoId } = req.params;
    
    const transcriptData = await tryGetTranscript(videoId);
    
    if (!transcriptData) {
      return res.json({ 
        success: false,
        transcript: "",
        message: "Transcript not available - this video may not have captions enabled" 
      });
    }

    res.json({
      success: true,
      transcript: transcriptData
    });
  } catch (error) {
    res.json({ 
      success: false,
      transcript: "",
      message: "Could not fetch transcript: " + error.message 
    });
  }
});

// Generate Q&A endpoint
app.post("/api/qa", async (req, res) => {
  try {
    const { summary, keyPoints, question, title } = req.body;

    if (!question) return res.status(400).json({ error: "Question required" });

    const qaPrompt = `You are answering questions ONLY about this specific YouTube video:

Video Title: ${title || "Video"}
Summary: ${summary}
Key Points: 
${keyPoints.map((p, i) => `${i + 1}. ${p}`).join("\n")}

The user asks: "${question}"

IMPORTANT: Only answer if the question is about THIS video's content. If the question is NOT about this video, respond with: "This question doesn't relate to the video content. Please ask something about the video above."

Provide a concise, accurate answer in 1-2 sentences based ONLY on the video content provided.`;

    const answer = await callGemini(qaPrompt);

    res.json({ success: true, question, answer });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Translate endpoint
app.post("/api/translate", async (req, res) => {
  try {
    const { text, language } = req.body;

    if (!text || !language) {
      return res.status(400).json({ error: "Text and language required" });
    }

    const translatePrompt = `Translate this text to ${language}:
"${text}"

Only provide the translated text, nothing else.`;

    const translated = await callGemini(translatePrompt);

    res.json({ success: true, original: text, translated, language });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Save note endpoint
app.post("/api/notes", async (req, res) => {
  try {
    const { videoId, title, summary, keyPoints, userNotes, userId } = req.body;

    const note = new Note({
      videoId,
      title,
      summary,
      keyPoints,
      userNotes,
      userId: userId || "anonymous"
    });

    await note.save();
    res.json({ success: true, noteId: note._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get notes endpoint
app.get("/api/notes/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const notes = await Note.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, notes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Bookmark endpoint
app.post("/api/bookmarks", async (req, res) => {
  try {
    const { videoId, title, thumbnail, url, userId } = req.body;

    const bookmark = new Bookmark({
      videoId,
      title,
      thumbnail,
      url,
      userId: userId || "anonymous"
    });

    await bookmark.save();
    res.json({ success: true, bookmarkId: bookmark._id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get bookmarks endpoint
app.get("/api/bookmarks/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const bookmarks = await Bookmark.find({ userId }).sort({ createdAt: -1 });
    res.json({ success: true, bookmarks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// History endpoint
app.get("/api/history/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const videos = await Video.find({ userId }).sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, videos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 YouTube Summarizer API running on port ${PORT}`);
});
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import URLInput from "./components/URLInput";
import ResultDisplay from "./components/ResultDisplay";
import Dashboard from "./components/Dashboard";
import TranslatePanel from "./components/TranslatePanel";
import QAPanel from "./components/QAPanel";

function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState(() => localStorage.getItem("userId") || `user_${Date.now()}`);
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState([]);

  // Initialize userId in localStorage
  useEffect(() => {
    localStorage.setItem("userId", userId);
  }, [userId]);

  // Fetch bookmarks and notes on mount
  useEffect(() => {
    if (activeTab === "dashboard") {
      fetchBookmarks();
      fetchNotes();
    }
  }, [activeTab]);

  const fetchBookmarks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bookmarks/${userId}`);
      setBookmarks(res.data.bookmarks || []);
    } catch (err) {
      console.error("Error fetching bookmarks:", err);
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/notes/${userId}`);
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  const handleSummarize = async () => {
    try {
      setLoading(true);
      setError("");
      
      const res = await axios.post("http://localhost:5000/api/summarize", {
        url,
        userId
      });

      setResult(res.data);
      setActiveTab("result");
    } catch (err) {
      setError(err.response?.data?.error || "Error generating summary");
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async () => {
    if (!result) return;
    try {
      await axios.post("http://localhost:5000/api/bookmarks", {
        videoId: result.videoId,
        title: result.title,
        thumbnail: result.thumbnail,
        url,
        userId
      });
      alert("✅ Bookmarked!");
    } catch (err) {
      alert("Error bookmarking video");
    }
  };

  const handleSaveNote = async (userNotes) => {
    if (!result) return;
    try {
      await axios.post("http://localhost:5000/api/notes", {
        videoId: result.videoId,
        title: result.title,
        summary: result.summary,
        keyPoints: result.keyPoints,
        userNotes,
        userId
      });
      alert("✅ Note saved!");
    } catch (err) {
      alert("Error saving note");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/40 backdrop-blur-md border-b border-purple-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">▶️</div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              YouTube Summarizer
            </h1>
          </div>
          <p className="text-purple-300 text-sm">AI-powered video intelligence</p>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-black/20 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 flex gap-0">
          {[
            { id: "home", label: "🏠 Home" },
            { id: "result", label: "📊 Results", show: !!result },
            { id: "dashboard", label: "📚 Dashboard" },
          ].map((tab) => (
            (tab.show !== false) && (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium transition ${
                  activeTab === tab.id
                    ? "bg-purple-600 text-white border-b-2 border-pink-400"
                    : "text-purple-300 hover:text-white hover:bg-purple-900/30"
                }`}
              >
                {tab.label}
              </button>
            )
          ))}
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "home" && (
          <div className="space-y-8">
            <URLInput
              url={url}
              setUrl={setUrl}
              onSubmit={handleSummarize}
              loading={loading}
              error={error}
            />

            {/* Features Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg p-6 border border-purple-500/30 hover:border-pink-500/50 transition">
                <div className="text-4xl mb-3">📝</div>
                <h3 className="text-xl font-bold text-white mb-2">Instant Summary</h3>
                <p className="text-purple-200">Get concise summaries of any YouTube video in seconds</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg p-6 border border-purple-500/30 hover:border-pink-500/50 transition">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="text-xl font-bold text-white mb-2">Key Points</h3>
                <p className="text-purple-200">Extract important ideas and timestamps automatically</p>
              </div>
              <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-lg p-6 border border-purple-500/30 hover:border-pink-500/50 transition">
                <div className="text-4xl mb-3">💾</div>
                <h3 className="text-xl font-bold text-white mb-2">Save & Organize</h3>
                <p className="text-purple-200">Bookmark videos and save personal notes</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "result" && result && (
          <ResultDisplay
            result={result}
            onBookmark={handleBookmark}
            onSaveNote={handleSaveNote}
            url={url}
          />
        )}

        {activeTab === "dashboard" && (
          <Dashboard
            bookmarks={bookmarks}
            notes={notes}
            onRefresh={() => {
              fetchBookmarks();
              fetchNotes();
            }}
          />
        )}
      </main>
    </div>
  );
}

export default App;
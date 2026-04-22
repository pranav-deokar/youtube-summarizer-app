import React, { useState } from "react";
import axios from "axios";
import TranslatePanel from "./TranslatePanel";
import QAPanel from "./QAPanel";

export default function ResultDisplay({ result, onBookmark, onSaveNote, url }) {
  const [activePanel, setActivePanel] = useState("summary");
  const [userNotes, setUserNotes] = useState("");
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);

  const handleCopyTimestamp = (timestamp) => {
    navigator.clipboard.writeText(timestamp);
    alert("✓ Timestamp copied!");
  };

  const handleFetchTranscript = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/transcript/${result.videoId}`
      );
      if (!res.data.success || !res.data.transcript) {
        alert("⚠️ " + (res.data.message || "Transcript not available for this video"));
        return;
      }
      setTranscript(res.data.transcript);
      setShowTranscript(true);
    } catch (err) {
      alert("⚠️ Could not fetch transcript - this video may not have captions enabled");
    }
  };

  const handleSaveNote = () => {
    if (userNotes.trim()) {
      onSaveNote(userNotes);
      setUserNotes("");
      setShowNoteModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Video Header */}
      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-6 border border-purple-500/30">
        <div className="flex gap-6">
          {result.thumbnail && (
            <img
              src={result.thumbnail}
              alt={result.title}
              className="w-32 h-24 rounded-lg object-cover"
            />
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-2">{result.title}</h2>
            <div className="flex gap-4 flex-wrap">
              {result.difficultyLevel && (
                <span className="px-3 py-1 rounded-full bg-blue-500/30 text-blue-200 text-sm">
                  📊 {result.difficultyLevel}
                </span>
              )}
              {result.topic && (
                <span className="px-3 py-1 rounded-full bg-purple-500/30 text-purple-200 text-sm">
                  🏷️ {result.topic}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={onBookmark}
          className="px-4 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-500 text-white font-semibold transition flex items-center gap-2"
        >
          📌 Bookmark
        </button>
        <button
          onClick={() => setShowNoteModal(true)}
          className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold transition flex items-center gap-2"
        >
          📝 Save Note
        </button>
        <button
          onClick={handleFetchTranscript}
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition flex items-center gap-2"
        >
          📄 Full Transcript
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold transition flex items-center gap-2"
        >
          ▶️ Watch Video
        </a>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-purple-500/30">
        {[
          { id: "summary", label: "📊 Summary" },
          { id: "keypoints", label: "🎯 Key Points" },
          { id: "timestamps", label: "⏱️ Timestamps" },
          { id: "translate", label: "🌍 Translate" },
          { id: "qa", label: "❓ Q&A" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActivePanel(tab.id)}
            className={`px-6 py-3 font-semibold transition ${
              activePanel === tab.id
                ? "text-pink-400 border-b-2 border-pink-400"
                : "text-purple-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Panels */}
      <div className="bg-black/20 rounded-xl p-8 border border-purple-500/20 min-h-96">
        {/* Summary Panel */}
        {activePanel === "summary" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Summary</h3>
            <p className="text-purple-200 leading-relaxed text-lg">
              {result.summary}
            </p>
          </div>
        )}

        {/* Key Points Panel */}
        {activePanel === "keypoints" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Key Points</h3>
            <ul className="space-y-3">
              {result.keyPoints?.map((point, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 p-3 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-200"
                >
                  <span className="text-pink-400 font-bold">{idx + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Timestamps Panel */}
        {activePanel === "timestamps" && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Important Timestamps</h3>
            <div className="space-y-2">
              {result.timestamps?.map((ts, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-purple-600/20 border border-purple-500/30 hover:border-pink-500/50 transition cursor-pointer"
                  onClick={() => handleCopyTimestamp(ts.time)}
                >
                  <div>
                    <p className="text-pink-400 font-bold">{ts.time}</p>
                    <p className="text-purple-200 text-sm">{ts.topic}</p>
                  </div>
                  <button className="text-purple-300 hover:text-pink-400">📋</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Translate Panel */}
        {activePanel === "translate" && (
          <TranslatePanel summary={result.summary} />
        )}

        {/* Q&A Panel */}
        {activePanel === "qa" && (
          <QAPanel
            summary={result.summary}
            keyPoints={result.keyPoints}
            title={result.title}
          />
        )}
      </div>

      {/* Transcript Modal */}
      {showTranscript && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto p-6 border border-purple-500/50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Full Transcript</h3>
              <button
                onClick={() => setShowTranscript(false)}
                className="text-purple-300 hover:text-white text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="text-purple-200 space-y-2 whitespace-pre-wrap text-sm">
              {transcript}
            </div>
          </div>
        </div>
      )}

      {/* Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-xl max-w-2xl w-full p-6 border border-purple-500/50">
            <h3 className="text-xl font-bold text-white mb-4">📝 Add Personal Notes</h3>
            <textarea
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              placeholder="Add your own notes, thoughts, or action items..."
              className="w-full h-32 px-4 py-3 rounded-lg bg-black/40 border border-purple-500/50 text-white placeholder-purple-400 focus:outline-none focus:border-pink-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSaveNote}
                className="flex-1 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold transition"
              >
                ✅ Save Note
              </button>
              <button
                onClick={() => setShowNoteModal(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-500 text-white font-semibold transition"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

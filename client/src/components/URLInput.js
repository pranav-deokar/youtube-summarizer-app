import React, { useState } from "react";

export default function URLInput({ url, setUrl, onSubmit, loading, error }) {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      onSubmit();
    }
  };

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-xl p-8 border border-purple-500/50 backdrop-blur-sm">
        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-2">Paste YouTube Link</h2>
        <p className="text-purple-200 mb-6">Enter any YouTube URL to get instant summary, key points, and more</p>

        {/* Input Section */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-4 py-3 rounded-lg bg-black/40 border border-purple-500/50 text-white placeholder-purple-400 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition"
            disabled={loading}
          />
          <button
            onClick={onSubmit}
            disabled={loading || !url}
            className={`px-8 py-3 rounded-lg font-bold transition ${
              loading || !url
                ? "bg-purple-800/50 text-purple-300 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500 active:scale-95"
            }`}
          >
            {loading ? "🔄 Processing..." : "✨ Summarize"}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/20 border-l-4 border-red-500 rounded p-4 text-red-200">
            <p className="font-semibold">⚠️ Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Info */}
        <div className="text-sm text-purple-300 mt-4 space-y-1">
          <p>✓ Works with YouTube, YouTube Shorts, and playlist videos</p>
          <p>✓ Generates summary, key points, and timestamps</p>
          <p>✓ Detects difficulty level and topic automatically</p>
        </div>
      </div>
    </div>
  );
}

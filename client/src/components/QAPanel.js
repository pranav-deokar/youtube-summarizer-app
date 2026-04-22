import React, { useState } from "react";
import axios from "axios";

export default function QAPanel({ summary, keyPoints, title }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const handleAsk = async () => {
    if (!question.trim()) return;

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/qa", {
        summary,
        keyPoints,
        question,
        title,
      });
      
      const newEntry = {
        q: question,
        a: res.data.answer,
      };
      
      setAnswer(res.data.answer);
      setHistory([newEntry, ...history]);
      setQuestion("");
    } catch (err) {
      alert("Error generating answer");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleAsk();
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">❓ Ask Questions About the Video</h3>

      <div className="flex gap-3">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask anything about the video content..."
          className="flex-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/50 text-white placeholder-purple-400 focus:outline-none focus:border-pink-500"
          disabled={loading}
        />
        <button
          onClick={handleAsk}
          disabled={loading || !question.trim()}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            loading || !question.trim()
              ? "bg-purple-800/50 text-purple-300 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-500 text-white"
          }`}
        >
          {loading ? "🔄 Thinking..." : "✨ Ask"}
        </button>
      </div>

      {/* Q&A History */}
      <div className="space-y-3">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-2">
            <div className="p-3 rounded-lg bg-pink-600/20 border border-pink-500/30">
              <p className="text-pink-300 text-sm font-semibold">Q: {item.q}</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-600/20 border border-blue-500/30 ml-4">
              <p className="text-blue-200 text-sm">A: {item.a}</p>
            </div>
          </div>
        ))}
      </div>

      {history.length === 0 && !answer && (
        <p className="text-purple-300 text-center py-8">
          Ask any question about the video content and get instant answers! 🤖
        </p>
      )}
    </div>
  );
}

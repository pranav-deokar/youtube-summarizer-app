import React, { useState } from "react";
import axios from "axios";

export default function TranslatePanel({ summary }) {
  const [language, setLanguage] = useState("Spanish");
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);

  const languages = [
    "Spanish",
    "French",
    "German",
    "Japanese",
    "Chinese (Mandarin)",
    "Hindi",
    "Portuguese",
    "Russian",
    "Korean",
    "Arabic",
  ];

  const handleTranslate = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/translate", {
        text: summary,
        language,
      });
      setTranslated(res.data.translated);
    } catch (err) {
      alert("Error translating text");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-white">🌍 Translate Summary</h3>

      <div className="flex gap-3">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-black/40 border border-purple-500/50 text-white focus:outline-none focus:border-pink-500"
        >
          {languages.map((lang) => (
            <option key={lang} value={lang} className="bg-slate-800">
              {lang}
            </option>
          ))}
        </select>
        <button
          onClick={handleTranslate}
          disabled={loading}
          className={`px-6 py-2 rounded-lg font-semibold transition ${
            loading
              ? "bg-purple-800/50 text-purple-300 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-500 text-white"
          }`}
        >
          {loading ? "🔄 Translating..." : "📝 Translate"}
        </button>
      </div>

      {translated && (
        <div className="p-4 rounded-lg bg-purple-600/20 border border-purple-500/30">
          <p className="text-sm text-purple-300 mb-2">Translated to {language}:</p>
          <p className="text-white leading-relaxed">{translated}</p>
        </div>
      )}
    </div>
  );
}

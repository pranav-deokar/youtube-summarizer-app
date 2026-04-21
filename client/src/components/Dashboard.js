import React, { useState } from "react";

export default function Dashboard({ bookmarks, notes, onRefresh }) {
  const [activeTab, setActiveTab] = useState("bookmarks");
  const [expandedNote, setExpandedNote] = useState(null);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-xl p-6 border border-purple-500/30">
        <h2 className="text-2xl font-bold text-white mb-2">📚 My Dashboard</h2>
        <p className="text-purple-200">Manage your bookmarks and saved notes</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-purple-500/30">
        <button
          onClick={() => setActiveTab("bookmarks")}
          className={`px-6 py-3 font-semibold transition ${
            activeTab === "bookmarks"
              ? "text-pink-400 border-b-2 border-pink-400"
              : "text-purple-300 hover:text-white"
          }`}
        >
          📌 Bookmarks ({bookmarks.length})
        </button>
        <button
          onClick={() => setActiveTab("notes")}
          className={`px-6 py-3 font-semibold transition ${
            activeTab === "notes"
              ? "text-pink-400 border-b-2 border-pink-400"
              : "text-purple-300 hover:text-white"
          }`}
        >
          📝 Notes ({notes.length})
        </button>
      </div>

      {/* Bookmarks Tab */}
      {activeTab === "bookmarks" && (
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <div className="text-center py-12 text-purple-300">
              <p className="text-lg">No bookmarks yet</p>
              <p className="text-sm">Bookmark videos to save them for later</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookmarks.map((bookmark) => (
                <div
                  key={bookmark._id}
                  className="bg-black/20 rounded-lg overflow-hidden border border-purple-500/30 hover:border-pink-500/50 transition"
                >
                  {bookmark.thumbnail && (
                    <img
                      src={bookmark.thumbnail}
                      alt={bookmark.title}
                      className="w-full h-32 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="text-white font-bold line-clamp-2">
                      {bookmark.title}
                    </h3>
                    <p className="text-purple-300 text-xs mt-2">
                      {new Date(bookmark.createdAt).toLocaleDateString()}
                    </p>
                    <a
                      href={bookmark.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 block w-full text-center px-3 py-2 rounded bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition"
                    >
                      ▶️ Watch
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Notes Tab */}
      {activeTab === "notes" && (
        <div className="space-y-4">
          {notes.length === 0 ? (
            <div className="text-center py-12 text-purple-300">
              <p className="text-lg">No notes yet</p>
              <p className="text-sm">Save notes while summarizing videos</p>
            </div>
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <div
                  key={note._id}
                  className="bg-black/20 rounded-lg p-4 border border-purple-500/30 hover:border-pink-500/50 transition cursor-pointer"
                  onClick={() =>
                    setExpandedNote(expandedNote === note._id ? null : note._id)
                  }
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-white font-bold">{note.title}</h3>
                      <p className="text-purple-300 text-sm mt-1 line-clamp-2">
                        {note.summary}
                      </p>
                    </div>
                    <span className="text-purple-300 text-xs">
                      {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Expanded View */}
                  {expandedNote === note._id && (
                    <div className="mt-4 pt-4 border-t border-purple-500/30 space-y-3">
                      <div>
                        <p className="text-purple-300 text-sm font-semibold">
                          Summary:
                        </p>
                        <p className="text-white text-sm mt-1">{note.summary}</p>
                      </div>

                      {note.keyPoints?.length > 0 && (
                        <div>
                          <p className="text-purple-300 text-sm font-semibold">
                            Key Points:
                          </p>
                          <ul className="text-white text-sm mt-1 space-y-1">
                            {note.keyPoints.map((point, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span className="text-pink-400">•</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {note.userNotes && (
                        <div>
                          <p className="text-purple-300 text-sm font-semibold">
                            Your Notes:
                          </p>
                          <p className="text-white text-sm mt-1 bg-purple-600/20 p-2 rounded">
                            {note.userNotes}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Refresh Button */}
      <button
        onClick={onRefresh}
        className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold transition"
      >
        🔄 Refresh
      </button>
    </div>
  );
}

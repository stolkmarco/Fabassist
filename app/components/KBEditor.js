"use client";

import { useState, useRef } from "react";

export default function KBEditor({ entry, onSave, onCancel, onFileUpload, categories }) {
  const [name, setName] = useState(entry.name || "");
  const [content, setContent] = useState(entry.content || "");
  const [category, setCategory] = useState(entry.category || "general");
  const [saving, setSaving] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  async function handleSave() {
    if (!name.trim() || !content.trim()) return;
    setSaving(true);
    await onSave({ ...entry, name: name.trim(), content: content.trim(), category });
    setSaving(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file && (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md") || file.name.endsWith(".csv"))) {
      onFileUpload(file);
    }
  }

  function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setContent(reader.result);
        if (!name) setName(file.name.replace(/\.\w+$/, ""));
      };
      reader.readAsText(file);
    }
  }

  const catIcons = { general: "📋", procedure: "📝", faq: "❓", script: "💬", policy: "📜" };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Drop Zone */}
      {!content && (
        <div
          className={`drop-zone rounded-2xl p-10 text-center mb-6 cursor-pointer ${dragOver ? "dragover" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-brand-purple/5 flex items-center justify-center">
            <svg className="w-7 h-7 text-brand-purple/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-600 mb-1">
            Drag & drop a file here, or click to browse
          </p>
          <p className="text-xs text-gray-400">.txt, .md, .csv supported</p>
          <input
            ref={fileRef}
            type="file"
            accept=".txt,.md,.csv,.text"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      )}

      {/* Form */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        {/* Name */}
        <div className="mb-5">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Entry Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Product FAQ, Escalation Procedure, Objection Handling"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 transition-all"
          />
        </div>

        {/* Category */}
        <div className="mb-5">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
            Category
          </label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-brand-purple text-white shadow-md shadow-brand-purple/20"
                    : "bg-gray-50 text-gray-600 border border-gray-200 hover:border-brand-purple/30"
                }`}
              >
                <span>{catIcons[cat]}</span>
                <span className="capitalize">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              Content
            </label>
            <span className="text-[11px] text-gray-400">
              {content.length.toLocaleString()} characters
            </span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste or type your knowledge base content here...&#10;&#10;This content will be used by the AI Copilot to generate Next Best Actions, suggestions, and retrieve relevant information during interactions."
            className="editor-area w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 transition-all"
            rows={12}
          />
        </div>

        {/* File upload (when content exists) */}
        {content && (
          <div className="mb-5">
            <button
              onClick={() => fileRef.current?.click()}
              className="text-sm text-brand-purple font-medium hover:underline"
            >
              📎 Replace with file upload
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".txt,.md,.csv,.text"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button
            onClick={onCancel}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim() || !content.trim() || saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-brand-purple to-brand-purple-light text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-purple/20 hover:shadow-brand-purple/30 transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="m5 13 4 4L19 7" />
                </svg>
                {entry.id ? "Update Entry" : "Save Entry"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

export default function KBList({ entries, selectedId, onSelect, onDelete }) {
  const catColors = {
    general: "badge-general",
    procedure: "badge-procedure",
    faq: "badge-faq",
    script: "badge-script",
    policy: "badge-policy",
  };

  function formatDate(dateStr) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function formatChars(n) {
    if (!n) return "0";
    if (n > 1000) return `${(n / 1000).toFixed(1)}k`;
    return n.toString();
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {entries.map((entry) => (
        <div
          key={entry.id}
          onClick={() => onSelect(entry)}
          className={`card-hover bg-white border rounded-2xl p-5 cursor-pointer ${
            selectedId === entry.id
              ? "border-brand-purple shadow-lg shadow-brand-purple/10"
              : "border-gray-200"
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                catColors[entry.category] || catColors.general
              }`}
            >
              {entry.category || "general"}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(entry.id);
              }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="m19 7-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          {/* Name */}
          <h3 className="font-bold text-[15px] text-gray-900 mb-2 leading-snug">
            {entry.name}
          </h3>

          {/* Content preview */}
          <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">
            {(entry.content || "").slice(0, 180)}
            {(entry.content || "").length > 180 ? "…" : ""}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between text-[11px] text-gray-400">
            <span>{formatChars(entry.content_length)} characters</span>
            <span>{formatDate(entry.created_at)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

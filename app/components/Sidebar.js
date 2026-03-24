"use client";

export default function Sidebar({ connected, stats, categoryFilter, setCategoryFilter, onNew, categories }) {
  const catIcons = {
    general: "📋",
    procedure: "📝",
    faq: "❓",
    script: "💬",
    policy: "📜",
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full flex-shrink-0">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-purple to-brand-magenta flex items-center justify-center shadow-lg shadow-brand-purple/25">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <div>
            <h2 className="font-bold text-sm text-gray-900">FAB Assist</h2>
            <p className="text-[11px] text-gray-500 font-medium">Studio</p>
          </div>
        </div>
      </div>

      {/* Connection Status */}
      <div className="px-6 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${connected ? "bg-green-500 pulse-dot" : "bg-amber-500"}`}
          />
          <span className="text-xs text-gray-500">
            {connected ? "Supabase connected" : "Not connected"}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 overflow-y-auto">
        <p className="px-2 mb-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
          Categories
        </p>

        <button
          onClick={() => setCategoryFilter("all")}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm mb-1 transition-all ${
            categoryFilter === "all"
              ? "bg-brand-purple/8 text-brand-purple font-semibold"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <span className="text-base">📚</span> All Entries
          </span>
          <span className="text-xs text-gray-400 font-medium">{stats.total}</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm mb-1 transition-all ${
              categoryFilter === cat
                ? "bg-brand-purple/8 text-brand-purple font-semibold"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="text-base">{catIcons[cat]}</span>
              <span className="capitalize">{cat}</span>
            </span>
            <span className="text-xs text-gray-400 font-medium">
              {stats.categories[cat] || 0}
            </span>
          </button>
        ))}
      </nav>

      {/* Bottom: New Entry */}
      <div className="px-4 py-4 border-t border-gray-200">
        <button
          onClick={onNew}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-brand-purple to-brand-purple-light text-white rounded-xl text-sm font-bold shadow-lg shadow-brand-purple/20 hover:shadow-brand-purple/30 transition-all hover:-translate-y-0.5"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14m-7-7h14" />
          </svg>
          New Entry
        </button>
      </div>
    </aside>
  );
}

"use client";

export default function StatsBar({ stats }) {
  function formatChars(n) {
    if (n > 1000000) return `${(n / 1000000).toFixed(1)}M`;
    if (n > 1000) return `${(n / 1000).toFixed(1)}k`;
    return n.toString();
  }

  return (
    <div className="px-8 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center gap-6">
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total</span>
        <span className="text-sm font-bold text-brand-purple">{stats.total}</span>
      </div>
      <div className="w-px h-4 bg-gray-200" />
      <div className="flex items-center gap-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Content</span>
        <span className="text-sm font-bold text-brand-purple">{formatChars(stats.totalChars)}</span>
        <span className="text-xs text-gray-400">chars</span>
      </div>
      <div className="w-px h-4 bg-gray-200" />
      <div className="flex items-center gap-4">
        {Object.entries(stats.categories)
          .filter(([, count]) => count > 0)
          .map(([cat, count]) => (
            <span key={cat} className="text-xs text-gray-500">
              <span className="capitalize font-medium">{cat}</span>{" "}
              <span className="text-brand-purple font-bold">{count}</span>
            </span>
          ))}
      </div>
    </div>
  );
}

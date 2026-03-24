"use client";

export default function Toast({ message, type = "success" }) {
  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    info: "bg-brand-purple",
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className={`toast ${colors[type] || colors.info} text-white px-5 py-3 rounded-xl text-sm font-medium shadow-2xl flex items-center gap-2.5`}
      >
        {type === "success" && (
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path d="m5 13 4 4L19 7" />
          </svg>
        )}
        {type === "error" && (
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" /><path d="m15 9-6 6m0-6 6 6" />
          </svg>
        )}
        {message}
      </div>
    </div>
  );
}

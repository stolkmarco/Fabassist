"use client";

import { useState, useEffect, useCallback } from "react";
import { getSupabase } from "./lib/supabase";
import Sidebar from "./components/Sidebar";
import KBList from "./components/KBList";
import KBEditor from "./components/KBEditor";
import Toast from "./components/Toast";
import StatsBar from "./components/StatsBar";

const CATEGORIES = ["general", "procedure", "faq", "script", "policy"];

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [editing, setEditing] = useState(null); // null = list view, object = editing
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);

  // ─── Fetch entries ───
  const fetchEntries = useCallback(async () => {
    try {
      const db = getSupabase();
      if (!db) { setLoading(false); return; }
      const { data, error } = await db
        .from("kb_entries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setEntries(data || []);
      setConnected(true);
    } catch (err) {
      console.error("Fetch error:", err);
      setConnected(false);
      showToast("Failed to connect to Supabase", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEntries(); }, [fetchEntries]);

  // ─── Filter entries ───
  useEffect(() => {
    let result = entries;
    if (categoryFilter !== "all") {
      result = result.filter((e) => e.category === categoryFilter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          (e.content || "").toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [entries, search, categoryFilter]);

  // ─── CRUD ───
  async function saveEntry(entry) {
    try {
      if (entry.id) {
        // Update
        const { error } = await getSupabase()
          .from("kb_entries")
          .update({
            name: entry.name,
            content: entry.content,
            category: entry.category,
            content_length: entry.content.length,
            updated_at: new Date().toISOString(),
          })
          .eq("id", entry.id);
        if (error) throw error;
        showToast("Entry updated", "success");
      } else {
        // Insert
        const { error } = await getSupabase().from("kb_entries").insert({
          name: entry.name,
          content: entry.content,
          category: entry.category || "general",
          content_length: entry.content.length,
        });
        if (error) throw error;
        showToast("Entry created", "success");
      }
      setEditing(null);
      setSelectedId(null);
      fetchEntries();
    } catch (err) {
      showToast(`Save failed: ${err.message}`, "error");
    }
  }

  async function deleteEntry(id) {
    if (!confirm("Delete this entry?")) return;
    try {
      const { error } = await getSupabase().from("kb_entries").delete().eq("id", id);
      if (error) throw error;
      showToast("Entry deleted", "success");
      if (selectedId === id) { setSelectedId(null); setEditing(null); }
      fetchEntries();
    } catch (err) {
      showToast(`Delete failed: ${err.message}`, "error");
    }
  }

  async function handleFileUpload(file) {
    const text = await file.text();
    const name = file.name.replace(/\.\w+$/, "");
    setEditing({ name, content: text, category: "general" });
    showToast(`File "${file.name}" loaded — edit and save`, "success");
  }

  function showToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }

  function handleNew() {
    setSelectedId(null);
    setEditing({ name: "", content: "", category: "general" });
  }

  function handleEdit(entry) {
    setSelectedId(entry.id);
    setEditing({ ...entry });
  }

  function handleBack() {
    setEditing(null);
    setSelectedId(null);
  }

  // ─── Stats ───
  const stats = {
    total: entries.length,
    categories: CATEGORIES.reduce((acc, cat) => {
      acc[cat] = entries.filter((e) => e.category === cat).length;
      return acc;
    }, {}),
    totalChars: entries.reduce((sum, e) => sum + (e.content_length || 0), 0),
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        connected={connected}
        stats={stats}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        onNew={handleNew}
        categories={CATEGORIES}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-8 py-5 border-b border-gray-200 bg-white">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              {editing ? (editing.id ? "Edit Entry" : "New Entry") : "Knowledge Base"}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {editing
                ? "Edit the content below and save"
                : `${filtered.length} ${filtered.length === 1 ? "entry" : "entries"}${categoryFilter !== "all" ? ` in ${categoryFilter}` : ""}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!editing && (
              <>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search knowledge base..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-64 pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10 transition-all"
                  />
                  <svg
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
                  </svg>
                </div>
                <button
                  onClick={handleNew}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-purple text-white rounded-xl text-sm font-semibold hover:bg-brand-purple-light transition-colors shadow-md shadow-brand-purple/20"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14m-7-7h14" />
                  </svg>
                  New Entry
                </button>
              </>
            )}
            {editing && (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Back
              </button>
            )}
          </div>
        </header>

        {/* Stats Bar */}
        {!editing && <StatsBar stats={stats} />}

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-3 border-brand-purple/30 border-t-brand-purple rounded-full animate-spin" />
                <p className="text-sm text-gray-500">Connecting to Supabase...</p>
              </div>
            </div>
          ) : editing ? (
            <KBEditor
              entry={editing}
              onSave={saveEntry}
              onCancel={handleBack}
              onFileUpload={handleFileUpload}
              categories={CATEGORIES}
            />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-20 h-20 rounded-2xl bg-brand-purple/5 flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-brand-purple/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-700 mb-1">No entries found</h3>
              <p className="text-sm text-gray-500 mb-4">
                {search ? "Try a different search term" : "Start building your knowledge base"}
              </p>
              {!search && (
                <button
                  onClick={handleNew}
                  className="px-5 py-2.5 bg-brand-purple text-white rounded-xl text-sm font-semibold hover:bg-brand-purple-light transition-colors"
                >
                  Add your first entry
                </button>
              )}
            </div>
          ) : (
            <KBList
              entries={filtered}
              selectedId={selectedId}
              onSelect={handleEdit}
              onDelete={deleteEntry}
            />
          )}
        </div>
      </main>

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}

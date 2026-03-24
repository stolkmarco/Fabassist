-- ═══════════════════════════════════════════════════════════
--  FAB Assist Studio — Knowledge Base Schema
--  Run this in your Supabase SQL Editor
-- ═══════════════════════════════════════════════════════════

-- Knowledge base entries table
CREATE TABLE IF NOT EXISTS kb_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT DEFAULT 'general' CHECK (category IN ('general', 'procedure', 'faq', 'script', 'policy')),
  content_length INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_kb_name ON kb_entries USING gin (to_tsvector('english', name));
CREATE INDEX IF NOT EXISTS idx_kb_content ON kb_entries USING gin (to_tsvector('english', content));
CREATE INDEX IF NOT EXISTS idx_kb_category ON kb_entries (category);
CREATE INDEX IF NOT EXISTS idx_kb_created ON kb_entries (created_at DESC);

-- Enable Row Level Security
ALTER TABLE kb_entries ENABLE ROW LEVEL SECURITY;

-- Policy: Allow all operations via anon key (for single-user / prototype use)
-- In production, replace with proper auth-based policies
CREATE POLICY "Allow all for anon" ON kb_entries
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Full-text search function
CREATE OR REPLACE FUNCTION search_kb(search_query TEXT)
RETURNS SETOF kb_entries AS $$
BEGIN
  RETURN QUERY
  SELECT *
  FROM kb_entries
  WHERE to_tsvector('english', name || ' ' || content) @@ plainto_tsquery('english', search_query)
  ORDER BY ts_rank(to_tsvector('english', name || ' ' || content), plainto_tsquery('english', search_query)) DESC
  LIMIT 10;
END;
$$ LANGUAGE plpgsql;

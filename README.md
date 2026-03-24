# FAB Assist Studio

Knowledge Base management UI for the AI Copilot Chrome Extension. Built with Next.js, deployed on Vercel, with Supabase as storage.

## Architecture

```
FAB Assist Studio (Vercel)  ──▶  Supabase (Postgres)  ◀──  Chrome Extension
      write/manage KB                  storage                  read KB
```

## Setup

### 1. Supabase
1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste and run `supabase-migration.sql`
3. Go to **Settings → API** → copy **Project URL** and **anon/public key**

### 2. Deploy to Vercel
1. Push this repo to GitHub
2. Import in [vercel.com](https://vercel.com)
3. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key
   ```
4. Deploy!

### 3. Chrome Extension
In the extension Settings tab, set:
- **Supabase URL** → same as above
- **Supabase Anon Key** → same as above

The extension reads directly from Supabase.

## Local Development
```bash
npm install
cp .env.example .env.local
# Fill in your Supabase credentials
npm run dev
```

## Categories
| Category | Use case |
|----------|----------|
| General | General knowledge, product info |
| Procedure | Step-by-step processes |
| FAQ | Frequently asked questions |
| Script | Response templates, talk tracks |
| Policy | Company policies, rules |

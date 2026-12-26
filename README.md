# Repostr

**One long-form video → a week of short-form clips, in your voice, ready to post**

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account (free tier works)
- OpenAI API key (for AI clip detection & caption generation)

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.local.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.local.example .env.local
   ```

3. Set up your Supabase project:
   - Create a new project at [supabase.com](https://supabase.com)
   - Run the migration in `supabase/migrations/001_initial.sql` in the SQL Editor
   - Enable **Email** auth in Authentication > Providers

4. Start the dev server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
  app/
    page.tsx         — Landing page
    layout.tsx       — Root layout
    globals.css      — Tailwind imports
    dashboard/
      page.tsx       — Main repurposing studio
  lib/
    db/
      schema.ts      — TypeScript interfaces for DB tables
supabase/
  migrations/
    001_initial.sql  — video_projects + clips tables with RLS
```

## Features

- Paste a YouTube/Vimeo URL or upload a video
- AI analyzes the video and finds the best moments
- Generates 5–10 short clips (15s–90s each)
- Each clip comes with: title, caption, hashtags
- Platform-specific formatting for TikTok, Instagram Reels, and YouTube Shorts
- Download ready-to-post clips

## Tech Stack

- Next.js 16 + React 19
- Tailwind CSS v4
- Supabase (auth + database)
- OpenAI API (video analysis + clip generation)
- Lucide React (icons)

## Roadmap

- [ ] Video upload & processing pipeline
- [ ] AI moment detection & clip generation
- [ ] Caption & hashtag generation
- [ ] Export to platform-ready formats
- [ ] User project history
- [ ] Bulk export / ZIP download

# Repostr

> One long-form video → a week of short-form clips, in your voice, ready to post.

**Stack:** Next.js 16 · Supabase · OpenAI Whisper + GPT-4o · FFmpeg · Tailwind 4

---

## What It Does

Repostr takes a long-form video (podcast, webinar, YouTube) and automatically:

1. **Transcribes** it with Whisper (timestamped, speaker-aware)
2. **Finds the best moments** — LLM identifies compelling clips based on engagement heuristics (topic shifts, emotional peaks, pattern breaks)
3. **Generates captions** — AI writes platform-optimized titles, descriptions, and hashtags for each clip
4. **Renders clips** — FFmpeg extracts each segment, adds captions, exports as individual files
5. **Bundles for download** — ZIP of all clips ready to upload to TikTok, Reels, Shorts

**The pitch:** "Drop a podcast episode. Get 7 days of Reels, Shorts, and TikToks — hooks, captions, and titles included."

## Quick Start

```bash
git clone https://github.com/anoophabib01-bit/apphunt-repostr.git
cd repostr
npm install
cp .env.local.example .env.local
# Fill in Supabase + OpenAI + S3/R2 keys
npm run dev
```

Open http://localhost:3000

## Required Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# OpenAI
OPENAI_API_KEY=sk-...           # Whisper + GPT-4o

# Storage (Cloudflare R2 or AWS S3)
R2_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET_NAME=repostr-videos

# Stripe
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Sentry
SENTRY_DSN=https://...
SENTRY_AUTH_TOKEN=...
SENTRY_ORG=...
SENTRY_PROJECT=repostr
NEXT_PUBLIC_SENTRY_DSN=https_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Project Structure

```
repostr/
├── src/app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (dashboard)/
│   │   ├── page.tsx              # Past projects list
│   │   ├── new/page.tsx          # Upload new video
│   │   └── [projectId]/page.tsx  # Clip review + export
│   └── api/
│       ├── auth/login/route.ts
│       ├── auth/signup/route.ts
│       └── checkout/route.ts
├── src/components/
│   ├── UploadZone.tsx             # Drag-and-drop upload
│   ├── ClipCard.tsx               # Individual clip preview
│   ├── ClipPlayer.tsx             # Video player with timeline
│   ├── ProjectCard.tsx            # Dashboard project card
│   └── VoiceProfileSetup.tsx      # Voice profile configuration
├── src/lib/
│   ├── auth.ts
│   ├── db.ts                      # Supabase client
│   ├── storage.ts                 # R2/S3 upload/download
│   └── stripe.ts
└── supabase/
    └── migrations/001_initial.sql
```

## Video Processing Pipeline

```
User uploads video (MP4, MOV, up to 2hrs)
         │
         ▼
   Store in R2/S3
   Queue background job
         │
         ▼
   1. Whisper transcription (timestamped)
         │
         ▼
   2. LLM analyzes transcript for compelling moments
      (topic shifts, emotional peaks, audience reactions)
         │
         ▼
   3. LLM generates: clip boundaries, titles, captions, hashtags
         │
         ▼
   4. FFmpeg extracts clips + burns captions
         │
         ▼
   5. User previews → adjusts → exports ZIP
```

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 16 + Tailwind 4 + shadcn/ui |
| Auth | Supabase Auth |
| Database | Supabase PostgreSQL |
| Transcription | OpenAI Whisper API |
| AI | OpenAI GPT-4o |
| Voice cloning | ElevenLabs (optional) |
| Video processing | FFmpeg + fluent-ffmpeg |
| Storage | Cloudflare R2 (zero egress) |
| Payments | Stripe |
| Queue | Inngest |
| Monitoring | Sentry |
| Hosting | Vercel + separate worker for video |

## Key Features

### P0 (MVP)
- [ ] Video upload (drag-and-drop + URL)
- [ ] Whisper transcription
- [ ] AI clip selection (3-7 clips per video)
- [ ] Caption + title generation
- [ ] Clip export (ZIP)

### P1 (Soon)
- [ ] Clip boundary editor (adjust start/end)
- [ ] Voice profile (style reference for captions)
- [ ] Project dashboard

### P2 (Later)
- [ ] Voice cloning (ElevenLabs)
- [ ] YouTube URL import (yt-dlp)
- [ ] Team accounts

## Railway Deployment

Repostr is deployed on Railway.

### Live URL

**https://repostr-production.up.railway.app**

### Railway Project Details

| Field | Value |
|---|---|
| **Project name** | repostr |
| **Project ID** | `132b6aec-5445-4cc8-b776-ec47a03969a2` |
| **Environment** | production |
| **Environment ID** | `e0d85b25-f1d6-43fe-9fe4-df76c80b2ea2` |
| **Region** | sfo (San Francisco) |
| **Status** | ✅ Online |
| **Replicas** | 1 running, 0 crashed |

### Service Details

| Field | Value |
|---|---|
| **Service name** | repostr |
| **Service ID** | `6bd9ff74-1198-4538-b69f-5b1d47b7a649` |
| **Latest deployment ID** | `65d24dbc-64cc-42ec-be81-85ec382d24ea` |
| **Deployment status** | ✅ SUCCESS |
| **Last deployed** | 2026-12-26 13:51:19 IST |
| **Public domain** | `repostr-production.up.railway.app` |
| **Internal domain** | `repostr.railway.internal` |
| **Port** | 3000 |
| **Build system** | Nixpacks (auto-detected from package.json) |
| **Start command** | `next start` |

### Environment Variables on Railway

Currently set:

| Variable | Value |
|---|---|
| `PORT` | 3000 |
| `RAILWAY_*` | Auto-injected by Railway |

> **⚠️ Action required:** Supabase, OpenAI, R2, and Stripe env vars are **not yet configured**. Add them via:
> ```bash
> railway variables set NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
> railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
> railway variables set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
> railway variables set OPENAI_API_KEY=sk-...
> railway variables set R2_ACCOUNT_ID=...
> railway variables set R2_ACCESS_KEY_ID=...
> railway variables set R2_SECRET_ACCESS_KEY=...
> railway variables set R2_BUCKET_NAME=repostr-videos
> ```

### Common Commands

```bash
railway logs          # Tail live logs
railway open          # Open in browser
railway shell         # SSH into container
railway redeploy      # Force redeploy
railway variables     # List all env vars
railway variables set KEY=value  # Set env var
```

## Product Hunt Strategy

- **Category:** AI Content Creation (5.6% top-5 rate)
- **Tagline:** "One long-form video → a week of short-form clips, in your voice"
- **Comment hook:** "Show us your best clip" — visual, shareable

See the full strategy in the [apphunt-suite](https://github.com/anoophabib01-bit/apphunt-suite) repo.

## License

MIT

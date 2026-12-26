# Agent Handoff — Repostr

## What This App Is

Repostr is an AI content repurposing tool. You upload a long-form video (podcast, webinar, YouTube), and it automatically extracts 3-7 short-form clips optimized for TikTok, Instagram Reels, and YouTube Shorts — complete with captions, titles, and hashtags.

**Pipeline:** Video upload → Whisper transcription → LLM finds best moments → FFmpeg renders clips → User downloads ZIP.

**Current status:** Scaffolded + deployed. Landing page, auth, dashboard shell exist and are live. Core video processing pipeline is not built.

## Key Decisions Already Made

- **Auth:** Supabase Auth with auto-confirmed email
- **AI:** OpenAI GPT-4o (clip selection) + Whisper (transcription)
- **Video:** FFmpeg + fluent-ffmpeg for clip extraction
- **Storage:** Cloudflare R2 (zero egress fees)
- **Payments:** Stripe (usage-based billing)
- **Queue:** Inngest for background video jobs

## Live Deployment

**URL:** https://repostr-production.up.railway.app

| Field | Value |
|---|---|
| Project ID | `132b6aec-5445-4cc8-b776-ec47a03969a2` |
| Service ID | `6bd9ff74-1198-4538-b69f-5b1d47b7a649` |
| Environment | production |
| Region | sfo |
| Status | ✅ Online |
| Last deployed | 2026-12-26 13:51 IST |

> **⚠️ Env vars not yet configured** on Railway — Supabase, OpenAI, R2, Stripe all need to be added. Only `PORT` and Railway defaults are set.

## File Structure

```
src/app/
├── (auth)/
│   ├── login/page.tsx
│   └── signup/page.tsx
├── (dashboard)/
│   ├── page.tsx                    # Past projects list
│   ├── new/page.tsx                # Upload new video
│   └── [projectId]/page.tsx        # Clip review + export
├── components/
│   ├── UploadZone.tsx               # Drag-and-drop upload
│   ├── ClipCard.tsx                 # Individual clip preview
│   ├── ClipPlayer.tsx               # Video player with timeline
│   ├── ProjectCard.tsx              # Dashboard project card
│   ├── CookieConsent.tsx
│   ├── Navbar.tsx / Footer.tsx
│   └── animations/
└── lib/
    ├── supabase.ts / supabase-server.ts
    └── db/schema.ts

supabase/
└── migrations/001_initial.sql
```

## What Needs Building

### P0 — Core Pipeline
1. Video upload (drag-and-drop + URL import via yt-dlp)
2. Whisper transcription endpoint
3. LLM clip selection (analyze transcript for compelling moments)
4. Caption + title + hashtag generation per clip
5. FFmpeg clip extraction + ZIP export
6. Project dashboard (past projects, re-download)

### P1 — Polish
7. Clip boundary editor (adjust start/end timestamps)
8. Voice profile (style reference for captions)
9. Usage metering (Stripe Meters)

## Full Plan

See `apphunt-suite/plans/Repostr.md` for the complete architecture, pipeline details, and week-by-week build plan.

## Env Vars

See `.env.local.example`. Key additions:
- `R2_ACCOUNT_ID` + `R2_ACCESS_KEY_ID` + `R2_SECRET_ACCESS_KEY` — Cloudflare R2 storage

## How to Continue

1. Read `apphunt-suite/plans/Repostr.md`
2. Start with video upload + R2 storage
3. `npm run dev` → http://localhost:3000

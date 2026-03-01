# SpotterAI — Project Analysis

## Overview

SpotterAI is an **AI-driven gym companion** progressive web app (PWA). It lets users track workouts, follow AI-generated routines, monitor progress/streaks, and chat with an AI fitness coach — all with offline-first capabilities.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.1 (App Router) |
| Language | TypeScript 5 |
| UI | React 19, Tailwind CSS 4, Lucide icons |
| State | Zustand |
| Backend/Auth | Supabase (Auth + Postgres via RLS) |
| AI | Mistral (`mistral-large-latest`) via Vercel AI SDK v6 |
| Offline | IndexedDB (`idb`), Background Sync API |
| PWA | `next-pwa` (service worker, manifest) |
| Charts | Recharts |
| Misc | date-fns, sonner (toasts), react-markdown, clsx, tailwind-merge |
| Package Manager | pnpm |

## Project Structure

```
spotterai/
├── app/
│   ├── layout.tsx              # Root layout (metadata, PWA config, Providers)
│   ├── globals.css             # Theme tokens, glass/glow utilities
│   ├── (marketing)/page.tsx    # Landing / hero page
│   ├── (auth)/
│   │   ├── layout.tsx          # Centered auth layout with brand flare
│   │   ├── login/              # Email/password + Google/Apple OAuth
│   │   ├── signup/             # Registration form
│   │   └── onboarding/        # Post-signup profile setup
│   ├── (app)/
│   │   ├── layout.tsx          # Auth-gated shell (checks user + onboarding)
│   │   ├── ClientNav.tsx       # Floating bottom nav bar
│   │   ├── dashboard/page.tsx  # Home — goals, activity summary, stats
│   │   ├── workout/page.tsx    # Start/manage workout sessions
│   │   ├── ai/page.tsx         # AI Coach chat interface
│   │   └── progress/page.tsx   # Stats, achievements, PRs
│   └── api/ai/chat/route.ts   # Streaming AI chat endpoint (Mistral)
├── components/
│   ├── Providers.tsx           # Toaster + AuthFeedback wrapper
│   ├── AuthFeedback.tsx        # URL-param-based toast notifications
│   └── QuickActionSheet.tsx    # Bottom sheet with quick actions
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Browser Supabase client
│   │   ├── server.ts           # Server Supabase client (cookies)
│   │   └── middleware.ts       # Session refresh + route protection
│   └── engine/
│       ├── progression.ts      # Types + linear progression calculator
│       ├── generate-workout.ts # Offline workout generator (pure function)
│       └── streak.ts           # Streak calculation logic (pure function)
├── hooks/
│   └── use-offline-sync.ts     # Online/offline state + sync queue hook
├── offline/
│   └── indexeddb.ts            # IndexedDB schema, queue CRUD, sync trigger
├── supabase/
│   ├── config.toml
│   └── migrations/
│       ├── initial_schema.sql          # Core tables (profiles, exercises, workouts, sets, streaks, ai_messages)
│       ├── add_user_trigger.sql        # Auto-create profile + streak on signup
│       └── update_user_profiles.sql    # Onboarding fields (name, location, routine, etc.)
├── proxy.ts                    # Next.js middleware (session management)
├── next.config.ts              # PWA + server actions config
├── package.json
└── tsconfig.json
```

## Route Groups & Auth Flow

- **`(marketing)`** — Public landing page at `/`. Unauthenticated users see the hero CTA.
- **`(auth)`** — Login, signup, and onboarding. Supports email/password, Google OAuth, and Apple OAuth via Supabase.
- **`(app)`** — All authenticated routes. The layout server-side checks for a valid user session and completed onboarding before rendering; otherwise redirects to `/login` or `/onboarding`.

**Auth flow:** Signup → email confirmation → onboarding (name, location, gym routine, time, experience) → dashboard.

## Database Schema (Supabase / Postgres)

All tables enforce **Row Level Security (RLS)** scoped to `auth.uid()`.

- **`user_profiles`** — Goal, experience level, weekly frequency, session duration, onboarding fields (name, location, gym routine/time), onboarding status.
- **`exercises`** — Global read-only library (name, muscle group, equipment, difficulty).
- **`workouts`** — Per-user workout sessions (date, status: draft/active/completed, duration).
- **`workout_exercises`** — Links exercises to a workout with target sets/reps/weight and ordering.
- **`sets`** — Individual set logs (reps, weight, completed).
- **`streaks`** — Current streak, longest streak, last workout date.
- **`ai_messages`** — Persisted chat history (role: user/assistant/system).

A database trigger (`handle_new_user`) automatically inserts a `user_profiles` and `streaks` row on signup.

## Key Features

### 1. AI Coach (`/ai`)
- Client-side chat UI using `@ai-sdk/react` (`useChat`).
- Streams responses from `POST /api/ai/chat` backed by **Mistral Large**.
- System prompt instructs the model to act as a focused fitness coach that can parse workout intents (ADD_EXERCISE, SWAP_EXERCISE, etc.).

### 2. Workout Engine (`lib/engine/`)
- **Offline-capable**, pure functions with zero network dependency.
- `generateWorkout()` — Builds a workout template from available exercises, experience level, goal, and target duration.
- `calculateProgression()` — Linear progression: if all target reps were hit, bump weight by 2.5 kg (beginner) or 1.25 kg; otherwise hold.
- `calculateNewStreak()` — Handles streak increment, reset (missed day), and same-day deduplication.

### 3. Offline / PWA
- **IndexedDB sync queue** stores actions (`INSERT_SET`, `UPDATE_WORKOUT`, `FINISH_WORKOUT`) when offline.
- On reconnect, triggers Background Sync API (falls back to manual queue processing).
- `useOfflineSync` hook exposes `isOnline`, `pendingSyncs`, and `logAction`.
- Service worker registered via `next-pwa` (disabled in dev).

### 4. UI / Design System
- **Dark-first** design with a lime-green (`#D4FF00`) brand accent.
- Glassmorphism utilities (`glass`, `glass-dark`) and glow effects (`lime-glow`).
- Mobile-optimized max-width container (`max-w-md`), floating bottom nav, rounded card system (`rounded-[2.5rem]`).
- Bold, italic, uppercase typographic style throughout.

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL       # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY  # Supabase anon/public key
NEXT_PUBLIC_SITE_URL           # App URL (for OAuth redirects)
```

## Scripts

```bash
pnpm dev       # Start dev server
pnpm build     # Production build
pnpm start     # Start production server
pnpm lint      # Run ESLint
```

## Notes & Observations

1. **Debug logging in production paths** — `lib/supabase/server.ts` and `app/(auth)/login/actions.ts` use `fs.appendFileSync` to write to `supabase-debug.log`. This will crash in edge/serverless environments and should be removed before deploy.
2. **`proxy.ts` vs middleware** — The file is named `proxy.ts` but appears intended to be `middleware.ts` (Next.js convention). It won't run as middleware unless renamed.
3. **Placeholder data** — The progress page uses hardcoded mock data (12.4k kg volume, 24 workouts, static achievements). These need to be wired to real queries.
4. **Workout page** — Currently static UI with a "Push Day" card and "Start Session" button; no active session flow is implemented yet.
5. **Zustand store** — A `store/` directory exists but is empty; Zustand is a dependency but not yet used.
6. **`src/` directory** — Contains a duplicate scaffolded app (`src/app/`) from `create-next-app`. This is unused and can be deleted.
7. **`features/` and `styles/` directories** — Both exist but are empty.

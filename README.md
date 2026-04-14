# Treknology

Plan adventures across India on a live map — treks, hikes, waterfalls, lakes, passes and Himalayan peaks. Compare organisers, track completed journeys with photos, and share itineraries.

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **Leaflet** + **OpenStreetMap** tiles for the interactive maps
- **Supabase** (auth, Postgres with RLS, storage) — `@supabase/ssr`
- **lucide-react** icons

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in Supabase credentials
npm run dev
```

Open http://localhost:3000

## Environment

`.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Supabase Setup

1. Create a new Supabase project.
2. In the SQL editor, run `supabase/schema.sql`.
3. Create a public storage bucket named `trek-photos` (see commented block at the end of `schema.sql`).
4. Copy the project URL and anon key into `.env.local`.

## Routes

- `/` — Landing page
- `/explore` — India map with state pins + state cards
- `/states/[slug]` — Expanded state map, landform legend, spots
- `/states/[slug]/[spotSlug]` — Spot detail, organisers, reviews, transport, photos
- `/todo` — Personal trek list (auth required)
- `/auth/login`, `/auth/signup`, `/auth/callback`

## Adding a state or spot

All data currently lives in:

- `src/data/states.ts`
- `src/data/spots.ts`
- `src/data/companies.ts`

Add an entry — it automatically shows up on the map and in the state cards.

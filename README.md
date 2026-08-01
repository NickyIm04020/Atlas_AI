<div align="center">

# Atlas AI

**An autonomous AI travel agent — you have a conversation, it plans the trip.**

![Atlas AI landing page](docs/images/landing.png)

</div>

## What this is

Most trip-planning tools are search forms wearing a chat bubble. Atlas isn't
that. You tell it where you want to go, in your own words, and it interviews
you the way a good travel agent would — a few short, adaptive questions,
never a wall of dropdowns. Once it has enough to go on, a dozen research
agents run in parallel (flights, hotels, restaurants, weather, safety,
visas, local transport, community reviews, packing), and Atlas assembles
everything into a day-by-day itinerary it can actually explain: every hotel,
every activity, every restaurant comes with a one-line reason it's there.

From there the trip is yours to edit — drag activities to reorder them, swap
hotels, add or delete anything, and the budget recalculates live.

This repo is a real, working build of that idea: not a mockup, not a design
file. Every button does something.

## Features

- **Conversational interview** — real Gemini-backed chat, adaptive
  follow-up questions, quick-reply suggestions, a live progress indicator,
  and a graceful retry path if the connection hiccups.
- **Live research dashboard** — 12 agents (Planner → Flights, Hotels,
  Restaurants, Weather, Safety, Visas, Transport, Reviews, Packing →
  Decision, Budget) animate through independent progress bars with
  expandable logs, mirroring the pipeline described in the product spec.
- **Fully editable itinerary dashboard** — drag-and-drop activity reordering,
  add/edit/delete activities, switch between researched hotel options,
  live budget recalculation against your target, a real Mapbox map with
  clickable pins, weather, flights, restaurants, safety/visa notes, a
  packing list, and save/export.
- **Premium UI** — dark mode by default, glassmorphism, a custom brand
  palette, Framer Motion throughout (and it respects `prefers-reduced-motion`
  globally), fully responsive from mobile to ultra-wide.
- **Real integrations where it counts** — Gemini for the AI layer, Mapbox
  for maps/geocoding. Flights, hotels, restaurants, weather, and community
  insights are realistic mocked services behind the same interface a live
  API would use, so swapping one in later doesn't touch calling code.

## Screenshots

| Interview | Research |
|---|---|
| ![AI interview](docs/images/interview.png) | ![Research dashboard](docs/images/research.png) |

| Dashboard | Mobile |
|---|---|
| ![Trip dashboard](docs/images/dashboard.png) | ![Mobile landing](docs/images/mobile-home.png) |

## The flow

```
Landing
  → "Start planning"
  → AI Interview            (adaptive questions, real Gemini)
  → "Generate My Trip"
  → Research Dashboard       (12 agents, live progress)
  → "View my trip"
  → Trip Dashboard            (fully editable, save/export)
```

No dead ends, no stub pages — every step in that chain is real.

## Tech stack

| Layer      | Choice                                                    |
| ---------- | ------------------------------------------------------------ |
| Framework  | Next.js 16 (App Router), TypeScript                           |
| Styling    | Tailwind CSS v4 (CSS-first config)                              |
| Components | shadcn/ui on Base UI (not Radix)                                 |
| Motion     | Framer Motion, globally reduced-motion-aware                      |
| State      | Zustand, persisted to localStorage                                 |
| Drag & drop | @dnd-kit                                                             |
| Maps       | Mapbox GL (real tiles + geocoding), lazy-loaded                       |
| AI         | Google Gemini (`gemini-2.5-flash`), server-only                        |
| Validation | zod                                                                      |
| Icons      | lucide-react                                                             |

## Architecture

```
UI (components/, app/)
  → features/     feature-scoped composition (interview, research, dashboard)
    → agents/     orchestration: the research pipeline + its progress/log animation
      → services/ typed data-access layer (flights, hotels, weather, maps, ...)
```

Components never call an external API directly. A feature owns its UI and
its hook/logic; agents wrap services with progress and logging for the
research dashboard; services are the only layer that talks to the outside
world — real, for Gemini and Mapbox, or a realistic mock behind the same
function signature for everything else.

Full write-up, including the reasoning behind specific decisions, lives in
[`/docs`](./docs):

- [`PRD.md`](./docs/PRD.md) — product vision and current status
- [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — the stack, the AI pipeline, state management
- [`FOLDER_STRUCTURE.md`](./docs/FOLDER_STRUCTURE.md) — what lives where
- [`API.md`](./docs/API.md) — the `/api/chat` contract
- [`FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md) — what's real vs. mocked
- [`DECISIONS.md`](./docs/DECISIONS.md) — specific technical calls and why
- [`ASSUMPTIONS.md`](./docs/ASSUMPTIONS.md) — what's assumed given no backend yet
- [`ROADMAP.md`](./docs/ROADMAP.md) — what's next

## Folder structure

```
src/
├─ app/              Routes. (app)/ is the post-landing shell (interview, research, dashboard);
│                     api/chat/ is the one server route (Gemini proxy)
├─ components/       ui/ (shadcn), layout/ (chrome), landing/, providers/
├─ features/         interview/, research/, dashboard/ — each owns its UI + hook/logic
├─ agents/           The research pipeline: agent-runner.ts + run-agents.ts
├─ services/         flights, hotels, restaurants, weather, reviews, advisory,
│                     budget, planner (mocked) + maps (real Mapbox)
├─ store/            Single Zustand store, persisted to localStorage
├─ hooks/, lib/, types/, utils/
docs/                 PRD, architecture, decisions, roadmap, screenshots
database/              Reserved for Supabase migrations — not used yet
```

## Getting started

### Prerequisites

- Node.js 20+
- A [Google AI Studio](https://aistudio.google.com/) API key (for Gemini)
- A [Mapbox](https://www.mapbox.com/) public access token

### Install

```bash
npm install
```

### Environment variables

Copy the example file and fill in your keys:

```bash
cp .env.local.example .env.local
```

```bash
# Required
GEMINI_API_KEY=your-gemini-key          # server-only, powers the AI interview + edit chat
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your-token   # public token, safe to expose client-side

# Not required yet — reserved for future phases (see docs/FUTURE_INTEGRATIONS.md)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENWEATHER_API_KEY=
AMADEUS_CLIENT_ID=
AMADEUS_CLIENT_SECRET=
```

Without `GEMINI_API_KEY`, the interview and dashboard chat will show a
connection error with a retry button (the rest of the app — research,
dashboard, drag-and-drop, budget, export — works with mock data regardless).
Without `NEXT_PUBLIC_MAPBOX_TOKEN`, the dashboard map renders a placeholder
instead of tiles.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command             | What it does                             |
| -------------------- | ------------------------------------------- |
| `npm run dev`        | Start the dev server (Turbopack)              |
| `npm run build`       | Production build                                |
| `npm run start`        | Serve the production build                        |
| `npm run lint`          | ESLint                                              |
| `npm run typecheck`     | `tsc --noEmit`                                      |
| `npm run format`         | Prettier (writes)                                    |

### Production build

```bash
npm run build
npm run start
```

### Deploying

This is a standard Next.js App Router app — it deploys cleanly to
[Vercel](https://vercel.com/new) (zero config) or any Node host that can run
`next build && next start`. Set the environment variables above in whatever
platform you deploy to; `GEMINI_API_KEY` must stay server-side (never add a
`NEXT_PUBLIC_` prefix to it).

## API overview

The app has exactly one API route: `POST /api/chat`, a thin, validated
(`zod`) proxy in front of Gemini so the API key never reaches the client.

- **`mode: "interview"`** — drives the AI interview. Takes the conversation
  history and known preferences, returns the next question, quick-reply
  suggestions, the merged preference set extracted so far, and whether
  enough information has been gathered to generate a trip.
- **`mode: "edit"`** — interprets a free-form dashboard chat message (e.g.
  *"I don't like museums"*, *"cheaper hotel"*) into a list of structured
  operations (`remove_activities_by_category`, `change_hotel_tier`, etc.)
  the client applies deterministically. The endpoint is live; the dashboard
  chat panel that calls it is the next thing on the roadmap.

Full request/response shapes are in [`docs/API.md`](./docs/API.md).

Everything else — flights, hotels, restaurants, weather, community
insights, safety/visa, packing, budget math, itinerary assembly — is a
plain typed function in `src/services`, called directly from the client.
Real Mapbox geocoding lives there too, since a public Mapbox token is safe
to call from the browser.

## Design philosophy

The brief for this project was explicit: don't build something that looks
like an AI chatbot demo or a generic admin dashboard. Concretely, that meant:

- A brand palette (deep indigo + warm gold) layered on top of shadcn's
  neutral base, not the default blue-on-gray look most Tailwind projects
  ship with.
- Motion used with intent — entrance animations, a hover-revealed drag
  handle, a typing indicator, an animated orbit on the landing hero — never
  motion for its own sake, and always switched off for users who've asked
  their OS to reduce it.
- No placeholder states. Empty days say "nothing planned yet"; a failed AI
  call shows a real error and a working retry button, not a spinner that
  never resolves.

## Roadmap

- [x] Landing page
- [x] AI interview (real Gemini)
- [x] Research dashboard (live agent pipeline)
- [x] Editable trip dashboard (drag-and-drop, hotel switching, map, save, export)
- [ ] Saved trips / settings / profile pages
- [ ] Wire the dashboard chat panel into the already-built `mode: "edit"` endpoint
- [ ] Replace mocked services with live providers; add Supabase persistence

Details in [`docs/ROADMAP.md`](./docs/ROADMAP.md).

## License

MIT.

## Credits

Built with Next.js, Tailwind CSS, shadcn/ui, Framer Motion, Zustand,
@dnd-kit, Mapbox, and Google Gemini.

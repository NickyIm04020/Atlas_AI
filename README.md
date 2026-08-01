<div align="center">

# Atlas AI

**An autonomous AI travel agent — you have a conversation, it plans the trip.**

</div>

## Preview

![Atlas AI Landing Page](docs/images/landing-page.png)

## Description

Most trip-planning tools are search forms wearing a chat bubble. Atlas isn't
that. You describe the kind of trip you want, in your own words, and it
interviews you the way a good travel agent would — a few short, adaptive
questions, never a wall of dropdowns. Once it has enough to go on, a dozen
research agents run in parallel (flights, hotels, restaurants, weather,
safety, visas, local transport, community reviews, packing), and Atlas
assembles everything into a day-by-day itinerary it can actually explain:
every hotel, every activity, every restaurant comes with a one-line reason
it's there.

From there the trip is yours to edit — drag activities to reorder them, swap
hotels, add or delete anything, and the budget recalculates live.

## Features

- **Conversational interview** — an adaptive, Gemini-backed chat that asks
  follow-up questions based on what you've already said, with quick-reply
  suggestions, a live progress indicator, and a graceful retry path if a
  request fails.
- **Live research dashboard** — twelve agents (planner, flights, hotels,
  restaurants, weather, safety, visas, transport, reviews, packing, decision,
  budget) animate through independent progress bars with expandable logs as
  they build the trip.
- **Fully editable itinerary dashboard** — drag-and-drop activity reordering,
  add/edit/delete activities, switch between researched hotel options, live
  budget recalculation against a target, an interactive Mapbox map with
  clickable pins, weather, flights, restaurants, safety/visa notes, a packing
  list, and save/export.
- **Premium UI** — dark mode by default, glassmorphism, a custom brand
  palette, motion throughout that respects `prefers-reduced-motion`, and full
  responsiveness from mobile to ultra-wide.
- **Typed, swappable service layer** — every data source (flights, hotels,
  restaurants, weather, community insights, budget, itinerary planning) sits
  behind a plain typed function interface, so a mocked implementation and a
  live provider are interchangeable without touching calling code.

## Tech Stack

| Layer        | Choice                                                 |
| ------------ | ------------------------------------------------------- |
| Framework    | Next.js 16 (App Router), TypeScript                        |
| Styling      | Tailwind CSS v4 (CSS-first config)                            |
| Components   | shadcn/ui on Base UI                                              |
| Motion       | Framer Motion, globally reduced-motion-aware                       |
| State        | Zustand, persisted to localStorage                                  |
| Drag & drop  | @dnd-kit                                                              |
| Maps         | Mapbox GL (real tiles + geocoding), lazy-loaded                       |
| AI           | Google Gemini (`gemini-2.5-flash`), server-only                        |
| Validation   | zod                                                                      |
| Icons        | lucide-react                                                             |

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
world — real, for Gemini and Mapbox, or a deterministic mock behind the same
function signature for everything else.

Further detail, including the reasoning behind specific technical decisions,
lives in [`/docs`](./docs):

- [`PRD.md`](./docs/PRD.md) — product vision and current status
- [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — the stack, the AI pipeline, state management
- [`FOLDER_STRUCTURE.md`](./docs/FOLDER_STRUCTURE.md) — what lives where
- [`API.md`](./docs/API.md) — the `/api/chat` contract
- [`FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md) — what's real vs. mocked
- [`DECISIONS.md`](./docs/DECISIONS.md) — specific technical calls and why
- [`ASSUMPTIONS.md`](./docs/ASSUMPTIONS.md) — what's assumed given no backend yet
- [`ROADMAP.md`](./docs/ROADMAP.md) — what's next

## Folder Structure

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
docs/                 Architecture notes, decisions, roadmap, screenshots
database/              Reserved for future Supabase migrations — not used yet
```

## Installation

Prerequisites:

- Node.js 20+
- A [Google AI Studio](https://aistudio.google.com/) API key (for Gemini)
- A [Mapbox](https://www.mapbox.com/) public access token

```bash
npm install
```

## Environment Variables

Copy the example file and fill in your own keys:

```bash
cp .env.local.example .env.local
```

```bash
# Required
GEMINI_API_KEY=your-gemini-key          # server-only, powers the AI interview + edit chat
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your-token   # public token, safe to expose client-side

# Not required yet — reserved for future integrations (see docs/FUTURE_INTEGRATIONS.md)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENWEATHER_API_KEY=
AMADEUS_CLIENT_ID=
AMADEUS_CLIENT_SECRET=
```

Without `GEMINI_API_KEY`, the interview and dashboard chat show a connection
error with a retry button — the rest of the app (research, dashboard,
drag-and-drop, budget, export) works with mock data regardless. Without
`NEXT_PUBLIC_MAPBOX_TOKEN`, the dashboard map renders a placeholder instead
of tiles.

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command             | What it does                  |
| -------------------- | ------------------------------- |
| `npm run dev`        | Start the dev server (Turbopack)   |
| `npm run build`       | Production build                     |
| `npm run start`        | Serve the production build             |
| `npm run lint`          | ESLint                                   |
| `npm run typecheck`     | `tsc --noEmit`                             |
| `npm run format`         | Prettier (writes)                            |

## Production Build

```bash
npm run build
npm run start
```

This is a standard Next.js App Router app — it deploys cleanly to
[Vercel](https://vercel.com/new) (zero config) or any Node host that can run
`next build && next start`. Set the environment variables above in whatever
platform you deploy to; `GEMINI_API_KEY` must stay server-side (never add a
`NEXT_PUBLIC_` prefix to it).

## Screenshots

| Interview | Research |
|---|---|
| ![AI interview](docs/images/interview.png) | ![Research dashboard](docs/images/research.png) |

| Dashboard | Mobile |
|---|---|
| ![Trip dashboard](docs/images/dashboard.png) | ![Mobile landing](docs/images/mobile-home.png) |

## API Overview

The app has exactly one API route: `POST /api/chat`, a thin, validated
(`zod`) proxy in front of Gemini so the API key never reaches the client.

- **`mode: "interview"`** — drives the AI interview. Takes the conversation
  history and known preferences, returns the next question, quick-reply
  suggestions, the merged preference set extracted so far, and whether
  enough information has been gathered to generate a trip.
- **`mode: "edit"`** — interprets a free-form dashboard chat message (e.g.
  *"I don't like museums"*, *"cheaper hotel"*) into a list of structured
  operations (`remove_activities_by_category`, `change_hotel_tier`, etc.)
  the client applies deterministically.

Full request/response shapes are in [`docs/API.md`](./docs/API.md).

## A note on data sources

This project intentionally uses deterministic mock services to simulate
flight, hotel, restaurant, weather, and community-review data. That's an
architecture decision, not a shortcut: every mocked service sits behind the
exact typed function signature a live integration would implement, so
wiring in a real provider (Amadeus for flights, Booking.com for hotels,
OpenWeather, Google Places, and so on) later means replacing the function
body, not redesigning the app around it. Gemini (the AI layer) and Mapbox
(maps and geocoding) are already live integrations, proving the pattern out
end to end. See [`docs/FUTURE_INTEGRATIONS.md`](./docs/FUTURE_INTEGRATIONS.md)
for the full list of what's real versus mocked today.

## Design Philosophy

The goal was to avoid anything that reads as a chatbot demo or a generic
admin dashboard. Concretely, that meant:

- A brand palette (deep indigo + warm gold) layered on top of shadcn's
  neutral base, not the default blue-on-gray look most Tailwind projects
  ship with.
- Motion used with intent — entrance animations, a hover-revealed drag
  handle, a typing indicator, an animated orbit on the landing hero — never
  motion for its own sake, and always switched off for users who've asked
  their OS to reduce it.
- No placeholder states. Empty days say "nothing planned yet"; a failed
  request shows a real error and a working retry button, not a spinner that
  never resolves.

## Future Improvements

- [ ] Saved trips / settings / profile pages
- [ ] Wire the dashboard chat panel into the already-built `mode: "edit"` endpoint
- [ ] Replace mocked services with live providers; add Supabase persistence and auth
- [ ] Multi-currency support and per-traveler cost splitting
- [ ] Shareable, read-only trip links

Details in [`docs/ROADMAP.md`](./docs/ROADMAP.md).

## License

MIT — see [LICENSE](./LICENSE).

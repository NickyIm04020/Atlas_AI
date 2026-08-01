# Folder Structure

```
Atlas AI/
├─ src/
│  ├─ app/
│  │  ├─ (app)/               Route group for post-landing pages — its own layout (AppHeader, offline banner)
│  │  │  ├─ interview/          AI interview
│  │  │  ├─ research/            Live research-agent dashboard
│  │  │  └─ dashboard/           Editable trip dashboard
│  │  ├─ api/
│  │  │  └─ chat/route.ts        Server-only Gemini proxy (interview + edit modes)
│  │  ├─ globals.css             Design tokens (Tailwind v4 CSS-first config)
│  │  ├─ layout.tsx              Root layout: fonts, theme + query + motion providers
│  │  ├─ page.tsx                Landing page
│  │  ├─ not-found.tsx, loading.tsx, error.tsx
│  ├─ components/
│  │  ├─ ui/                    shadcn/ui primitives (Base UI, not Radix — see ARCHITECTURE.md)
│  │  ├─ layout/                 App chrome: navbar, app header, footer, offline banner, theme toggle
│  │  ├─ landing/                 Landing-page-only sections
│  │  └─ providers/               Theme, React Query, and Framer Motion (reduced-motion) providers
│  ├─ features/
│  │  ├─ interview/                Chat UI + `useInterview` hook (Gemini-backed, with retry)
│  │  ├─ research/                  Agent card UI + icon map
│  │  └─ dashboard/                 Timeline, drag-and-drop, budget chart, map, trip cards, export
│  ├─ agents/                      Orchestration over services: `agent-runner.ts` (progress/log animation)
│  │                                 + `run-agents.ts` (the Planner → ... → Decision pipeline)
│  ├─ services/                    Typed data-access layer — flights/hotels/restaurants/weather/
│  │                                 reviews/advisory/budget/planner (mocked) + maps (real Mapbox)
│  ├─ store/                       Zustand store (`use-app-store.ts`) — interview, research progress,
│  │                                 active trip, saved trips, settings; persisted to localStorage
│  ├─ hooks/                       Reusable hooks (`use-scrolled`, `use-online-status`)
│  ├─ lib/                          App-level setup: constants, `cn()`, Gemini client, delay helper
│  ├─ types/                        Shared TypeScript types (trip, itinerary, conversation, research)
│  └─ utils/                        Small pure helper functions — empty until needed
├─ database/                       Supabase schema + migrations — not used yet, no DB in this build
│  └─ migrations/
├─ docs/                           This documentation set (+ images/ for README screenshots)
└─ public/                         Static assets
```

## Conventions

- One component per file, named after the component (`hero-section.tsx` ->
  `HeroSection`).
- `components/ui` is shadcn-managed — prefer regenerating via the CLI over
  hand-editing when possible.
- A feature's UI lives in `features/<name>/components`; its data/state
  logic lives in a hook or plain functions beside it (e.g.
  `features/dashboard/itinerary-actions.ts`). Components call features,
  features call services — services never get imported directly by `app/`
  pages except through a feature or agent.
- Anything reusable across features belongs in `lib`, `hooks`, `types`, or
  `utils` — not duplicated inline.
- Folders that are architecturally required but not yet populated
  (`database`) carry a short `README.md` explaining their intended
  contents so the structure is self-documenting.

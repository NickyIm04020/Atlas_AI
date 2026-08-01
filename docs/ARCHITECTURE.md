# Architecture Overview

## Stack

| Layer       | Choice                                                                |
| ----------- | --------------------------------------------------------------------- |
| Framework   | Next.js 16 (App Router), TypeScript                                   |
| Styling     | Tailwind CSS v4 (CSS-first config, no `tailwind.config.ts`)           |
| Components  | shadcn/ui (Base UI primitives, not Radix)                             |
| Motion      | Framer Motion, globally reduced-motion-aware via `MotionConfig`       |
| State       | Zustand (`persist` middleware → localStorage)                         |
| Data        | React Query (client, reserved for future server data), Route Handlers |
| Drag & drop | `@dnd-kit`                                                            |
| Maps        | Mapbox GL (real tiles + geocoding), loaded via `next/dynamic`         |
| Icons       | lucide-react                                                          |
| Theming     | next-themes (class-based dark mode)                                   |
| Validation  | zod, on the one API route that accepts external input                 |
| AI          | Google Gemini (`gemini-2.5-flash`), server-only                       |

## Layering

```
UI (components/, app/)
   -> features/        feature-scoped composition (interview, research, dashboard)
      -> agents/       orchestration: progress/log animation + the research pipeline
         -> services/  typed data-access layer (flights, hotels, weather, maps, ...)
```

Components never call external APIs directly. A feature's hook or plain
functions own its logic; agents wrap services with progress/logging
semantics for the research dashboard; services are the only layer that
talks to the outside world (or, for the still-mocked ones, returns
realistic data behind the same interface a live integration would
implement).

## The AI agent pipeline

`src/agents/run-agents.ts` runs the pipeline the product spec describes:

```
Planner (geocode destination)
  -> Flight, Hotel, Restaurant, Weather, Safety, Visa, Review, Packing   (parallel)
  -> Transport
  -> Decision (assembles the full itinerary via planner-service)
  -> Budget (finalizes the breakdown)
```

Each step reports live progress/log lines to the Zustand store via
`agent-runner.ts`'s `runAgent()`, which is what the research dashboard
renders. The itinerary assembly itself (day-by-day activities, matching
categories to interests, reasoning strings) is deterministic — the two
genuinely AI-driven touchpoints are the **interview** (adaptive questions,
structured preference extraction) and **dashboard chat edits** (free-form
request → structured `EditOperation[]`), both via `/api/chat`.

## State management

A single Zustand store (`src/store/use-app-store.ts`) holds: interview
messages + extracted preferences, research agent progress, the active
itinerary, saved trips, and settings — persisted to `localStorage` so
everything survives navigation and refresh. `hasHydrated` guards
`/research` and `/dashboard`'s redirect logic against Zustand's
async rehydration (persisted state loads a tick after first render; without
the guard, those pages would bounce back to `/interview` before the
persisted data arrives).

## Rendering & theming

- Tailwind v4's CSS-first config: design tokens are OKLCH custom properties
  in `src/app/globals.css`, exposed via `@theme inline`. There is no
  `tailwind.config.ts`.
- Dark mode is class-based (`.dark` on `<html>`), toggled by `next-themes`
  and defaulting to dark.
- Brand tokens: `--brand` (deep indigo) and `--gold` (warm amber accent),
  layered on top of shadcn's neutral base palette.
- Reduced motion is handled at two levels: Framer Motion components
  globally respect it via `<MotionConfig reducedMotion="user">`
  (`components/providers`); a global `prefers-reduced-motion` media query
  in `globals.css` collapses everything else (Tailwind's `animate-*`
  utilities, plain CSS transitions).

## Notable implementation details

- **Base UI, not Radix.** shadcn/ui here is built on `@base-ui/react`. The
  polymorphic prop is `render={<Element />}` (plus `nativeButton={false}`
  when rendering a non-`<button>`), not `asChild`.
- **Mapbox is real, dynamically imported.** `next/dynamic` with
  `ssr: false` keeps `mapbox-gl`'s ~200KB+ payload out of every route
  except `/dashboard`.
- **Drag-and-drop preserves time slots.** Reordering activities reassigns
  the day's existing start times to their new order rather than leaving
  times untouched — see DECISIONS.md.

# Architecture Overview

## Stack

| Layer      | Choice                                                         |
| ---------- | -------------------------------------------------------------- |
| Framework  | Next.js (App Router), TypeScript                               |
| Styling    | Tailwind CSS v4 (CSS-first config, no `tailwind.config.ts`)    |
| Components | shadcn/ui (Base UI primitives under the hood, not Radix)       |
| Motion     | Framer Motion                                                  |
| Data       | React Query (client), Next.js Route Handlers (server)          |
| Icons      | lucide-react                                                   |
| Theming    | next-themes (class-based dark mode)                            |
| Database   | Supabase / PostgreSQL (not wired up yet — Phase 1 has no data) |
| AI         | Anthropic (Claude), behind a swappable service interface       |

## Layering

```
UI (components/, app/)
   -> features/        feature-scoped composition (interview, dashboards, chat)
      -> agents/       modular AI agent pipeline (planner, flight, hotel, ...)
      -> services/     typed data-access layer (flights, hotels, weather, AI, ...)
```

Components never call external APIs directly. Features compose UI with
hooks/state. Agents contain the reasoning/orchestration for one concern.
Services are the only layer that talks to the outside world (or, today,
returns realistic mock data behind the same interface a live integration
would implement). This means swapping a mock for a live API later is a
service-layer change only — no UI or agent code should need to move.

## AI agent pipeline (target shape, not yet implemented)

```
Planner Agent
  -> Flight, Hotel, Restaurant, Weather, Budget, Safety, Visa, Transport,
     Review, Packing Agents  (run in parallel where possible)
  -> Decision Agent           (reconciles agent outputs into one plan)
  -> Final Travel Plan
```

Shared types for this pipeline already live in `src/types/trip.ts` so later
phases build against a stable contract.

## Rendering & theming

- Tailwind v4's CSS-first config: design tokens are OKLCH custom properties
  in `src/app/globals.css`, exposed via `@theme inline`. There is no
  `tailwind.config.ts`.
- Dark mode is class-based (`.dark` on `<html>`), toggled by `next-themes`
  and defaulting to dark to match the product's premium, cinematic tone.
- Brand tokens: `--brand` (deep indigo) and `--gold` (warm amber accent),
  layered on top of shadcn's neutral base palette rather than replacing the
  whole system, so every shadcn component still themes correctly.

## Notable implementation detail

This project's shadcn/ui was initialized on a version built on
**`@base-ui/react`**, not Radix. The polymorphic prop is `render={<Element />}`,
not `asChild`. Keep this in mind when adding new shadcn components or
wrapping triggers/buttons in a custom element.

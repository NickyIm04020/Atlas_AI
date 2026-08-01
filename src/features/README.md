# Features

Feature-oriented modules that compose UI + hooks + local state for a specific
product surface (e.g. `ai-interview`, `research-dashboard`, `itinerary`,
`chat`). Each feature owns its own components, hooks, and types, and talks to
`src/services` for data — it never talks to external APIs directly.

Nothing lives here yet; this folder is scaffolded in Phase 1 ahead of Phase 2
(AI interview / chat) and Phase 3+ (research + itinerary dashboards).

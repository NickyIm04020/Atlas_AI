# Features

Feature-oriented modules that compose UI + hooks + local state for a specific
product surface: `interview` (the AI chat intake), `research` (the live
agent-progress dashboard), and `dashboard` (the editable trip itinerary).
Each feature owns its own components and hooks, and talks to `src/services`
(directly) or `src/agents` (for the research pipeline) for data — it never
calls an external API directly.

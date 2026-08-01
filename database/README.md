# Database

Supabase/PostgreSQL schema, migrations, and typed client setup.

Not in use yet — the app currently persists everything (interview state,
active itinerary, saved trips) to `localStorage` via Zustand's `persist`
middleware (see `src/store/use-app-store.ts`). Once trips need to survive
across devices, this is where `migrations/` SQL files and generated
Supabase types will live.

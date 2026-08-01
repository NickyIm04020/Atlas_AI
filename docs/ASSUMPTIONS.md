# Assumptions

- **AI provider**: Google Gemini (`gemini-2.5-flash`), called server-side
  from `src/app/api/chat/route.ts`. Requires `GEMINI_API_KEY`.
- **Maps**: Mapbox (real tiles + geocoding), requires
  `NEXT_PUBLIC_MAPBOX_TOKEN`. Public tokens are safe to expose client-side
  by design.
- **Persistence**: no database yet. The active trip, conversation, saved
  trips, and preferences live in `localStorage` via Zustand's `persist`
  middleware (`atlas-ai-store`). This is a deliberate stand-in for Supabase
  — swapping in real persistence later means replacing the store's
  `persist` config with API calls, not redesigning the state shape.
- **Package manager**: npm.
- **Version control**: git, local only, no remote configured. Commits
  happen after each verified milestone.
- **Public URL sharing**: no tunnel tool (ngrok/cloudflared) assumed
  available — each milestone is verified via the local dev server URL.
- **Data**: flights, hotels, restaurants, weather, community insights,
  safety/visa advisories, and packing lists are all mocked (realistic,
  simulated-delay service modules) — see
  [FUTURE_INTEGRATIONS.md](./FUTURE_INTEGRATIONS.md). Only Gemini and
  Mapbox are real integrations.
- **Design direction**: dark mode is the default theme, with a fully
  polished light mode maintained in parallel.
- **No payments/booking**: the product plans and explains trips; it does
  not process bookings or payments (see [PRD.md](./PRD.md) non-goals).

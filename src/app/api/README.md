# API Routes

- `chat/route.ts` — server-only Gemini proxy. `mode: "interview"` drives the
  AI interview (adaptive question, extracted preferences, ready-to-generate
  signal); `mode: "edit"` interprets free-form dashboard chat into structured
  `EditOperation`s the client applies deterministically. Keeps `GEMINI_API_KEY`
  off the client.

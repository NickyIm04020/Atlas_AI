# API Documentation

No API routes exist yet — Phase 1 is a static landing page with no server-side
logic or persistence.

## Planned shape (Phase 2+)

Route handlers will live under `src/app/api/*/route.ts`. Anticipated routes:

| Route                 | Purpose                                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `POST /api/chat`      | AI interview turn — send conversation state, get next question or a signal that enough context has been gathered |
| `POST /api/plan`      | Kick off the research + itinerary generation pipeline                                                            |
| `GET /api/plan/:id`   | Fetch a generated itinerary                                                                                      |
| `PATCH /api/plan/:id` | Apply a conversational edit to an existing itinerary                                                             |

All route handlers will call into `src/services` for data access and
`src/agents` for AI orchestration — no external API calls or business logic
directly inside route handlers.

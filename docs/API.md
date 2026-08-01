# API Documentation

## `POST /api/chat`

Server-only proxy in front of Gemini — keeps `GEMINI_API_KEY` off the
client. Validates its body with `zod` and returns typed JSON.

### `mode: "interview"`

Drives the AI interview. Request:

```json
{
  "mode": "interview",
  "messages": [
    { "id": "...", "role": "user", "content": "...", "createdAt": 0 }
  ],
  "preferences": { "destination": "Kyoto, Japan" }
}
```

Response (`InterviewTurnResponse`):

```json
{
  "reply": "How many people are traveling?",
  "suggestions": ["Just me", "2 of us", "A family of 4"],
  "extracted": { "destination": "Kyoto, Japan" },
  "readyToGenerate": false
}
```

`extracted` is always the _full_ merged preference set known so far, not a
diff — the client overwrites its local state with it each turn.

### `mode: "edit"`

Interprets a free-form dashboard chat message (e.g. "I don't like museums")
into structured mutations the client applies deterministically. Request:

```json
{
  "mode": "edit",
  "message": "cheaper hotel",
  "itinerarySummary": { "...": "..." }
}
```

Response (`EditTurnResponse`):

```json
{
  "reply": "Switching to a more budget-friendly hotel.",
  "operations": [{ "type": "change_hotel_tier", "tier": "cheaper" }]
}
```

Allowed `operations[].type`: `remove_activities_by_category`,
`remove_activity`, `shift_activities_time`, `change_hotel_tier`,
`set_budget_target`, `add_note`.

## Everything else

Every other data need (flights, hotels, restaurants, weather, community
insights, safety/visa, packing, budget, geocoding) is a plain function in
`src/services`, called directly from client components/hooks — there's no
route handler for them, since they're either pure mocks or (Mapbox
geocoding) safe to call with a public token straight from the browser.

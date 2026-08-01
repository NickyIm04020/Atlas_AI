# Services

Typed data-access layer. Each file is a small module behind a plain async
function interface — swapping a mock for a live provider later means
reimplementing the same function signature, no caller changes.

- `maps-service.ts` — **real** Mapbox geocoding (public token, safe client-side).
- `flight-service.ts`, `hotel-service.ts`, `restaurant-service.ts`,
  `weather-service.ts`, `reddit-service.ts`, `advisory-service.ts`,
  `budget-service.ts`, `planner-service.ts` — realistic mocked data with a
  simulated network delay, ready to be swapped for Amadeus/Booking/
  OpenWeather/Reddit/etc.

`src/app/api/chat/route.ts` wraps the one other real integration (Gemini) —
kept server-side since it needs a secret key.

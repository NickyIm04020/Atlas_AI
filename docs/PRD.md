# Atlas AI — Product Requirements Document

## Vision

Atlas AI is an autonomous AI travel agent. Instead of search forms and filters,
the user has a conversation. Atlas asks adaptive follow-up questions until it
has enough context, researches across multiple sources in parallel, and
produces a complete, personalized itinerary — with reasoning behind every
recommendation. The user can then keep refining the plan conversationally
("I don't like museums", "make it cheaper", "reduce walking").

## Target experience

A flagship-quality product feel — comparable to Apple, Linear, Airbnb, or
Notion — not a generic AI chatbot wrapper or admin dashboard. Premium
typography, motion, glassmorphism, dark mode, and full responsiveness are
non-negotiable across every phase.

## Core user flows

1. **Landing** — understand what Atlas does and start planning.
2. **AI interview** — conversational intake of trip preferences (destination,
   budget, dates, travelers, interests, food, walking tolerance, luxury
   level, health constraints, visa status, shopping, photography, adventure,
   nightlife, hidden gems). Adaptive: stops asking once it has enough signal.
3. **Research dashboard** — visible, animated progress as modular agents
   (flights, hotels, restaurants, weather, budget, safety, visa, transport,
   reviews, packing) research in parallel.
4. **Itinerary dashboard** — trip summary, interactive timeline, daily plan,
   budget breakdown, weather, walking/travel time, hotel, flights,
   restaurants, maps, packing list, emergency info. Fully editable.
5. **Conversational editing** — the user can request changes at any point and
   the itinerary updates dynamically.

## Non-goals (for now)

- Real payment/booking flows.
- Guaranteed-accurate live pricing (early phases use mocked data behind real
  service interfaces — see [FUTURE_INTEGRATIONS.md](./FUTURE_INTEGRATIONS.md)).

## Current status

Flows 1–4 are fully built and functional end to end: landing → AI interview
(real Gemini) → research dashboard (live agent pipeline) → editable trip
dashboard (drag-and-drop, hotel switching, real Mapbox map, save, export).
Flow 5 (conversational editing) has its AI endpoint built (`mode: "edit"`
in `/api/chat`) but isn't wired into the dashboard UI yet. See
[ROADMAP.md](./ROADMAP.md) for what's next.

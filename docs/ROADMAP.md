# Roadmap

- [x] **Foundation**: project setup, folder architecture, theme system,
      navigation, premium landing page.
- [x] **Core loop**: AI interview (real Gemini), research dashboard (live
      agent pipeline), editable trip dashboard (drag-and-drop,
      hotel/activity editing, real Mapbox map, save, export). No dead
      ends — every page in the primary flow works.
- [ ] **Saved trips, settings, profile**: browse/reopen saved trips by id,
      unit/currency preferences, share links.
- [ ] **Conversational dashboard editing**: wire the already-built
      `mode: "edit"` API into a dashboard chat panel so "I don't like
      museums" / "cheaper hotel" / "move everything to evening" apply live.
- [ ] **Real integrations**: replace the mocked flights/hotels/restaurants/
      weather/community-insights services with live providers (see
      FUTURE_INTEGRATIONS.md), add Supabase-backed persistence and auth so
      trips survive across devices, not just localStorage.

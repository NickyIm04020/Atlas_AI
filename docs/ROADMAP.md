# Roadmap

- [x] **Phase 1 — Foundation**: project setup, folder architecture, theme
      system, navigation, premium landing page.
- [x] **Phase 2 — Fully functional core loop**: AI interview (real Gemini),
      research dashboard (live agent pipeline), editable trip dashboard
      (drag-and-drop, hotel/activity editing, real Mapbox map, save,
      export). No dead ends — every page in the primary flow works.
- [ ] **Phase 3 — Saved trips, settings, profile**: browse/reopen saved
      trips by id, unit/currency preferences, share links.
- [ ] **Phase 4 — Conversational dashboard editing**: wire the already-built
      `mode: "edit"` API into a dashboard chat panel so "I don't like
      museums" / "cheaper hotel" / "move everything to evening" apply live.
- [ ] **Phase 5 — Real integrations**: replace mocked flights/hotels/
      restaurants/weather/community-insights services with live providers
      (see FUTURE_INTEGRATIONS.md), add Supabase-backed persistence and
      auth so trips survive across devices, not just localStorage.

Each phase stops for review and approval before the next begins. Commits
are made after each phase is verified working.

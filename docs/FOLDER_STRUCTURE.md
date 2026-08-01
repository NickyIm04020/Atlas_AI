# Folder Structure

```
Atlas AI/
├─ src/
│  ├─ app/                 Next.js App Router pages, layouts, route handlers
│  │  ├─ api/               Route Handlers (empty in Phase 1)
│  │  ├─ globals.css         Design tokens (Tailwind v4 CSS-first config)
│  │  ├─ layout.tsx          Root layout: fonts, theme + query providers
│  │  └─ page.tsx            Landing page composition
│  ├─ components/
│  │  ├─ ui/                shadcn/ui primitives (button, sheet, separator, ...)
│  │  ├─ layout/             App chrome: navbar, footer, logo, theme toggle
│  │  ├─ landing/            Landing-page-only sections (hero, features, FAQ, ...)
│  │  └─ providers/          Theme + React Query context providers
│  ├─ features/              Feature-scoped modules (AI interview, dashboards) — Phase 2+
│  ├─ agents/                Modular AI agent pipeline — Phase 2+
│  ├─ services/               Typed data-access layer (flights, hotels, AI, ...) — Phase 2+
│  ├─ hooks/                 Reusable React hooks (e.g. use-scrolled)
│  ├─ lib/                    App-level setup: constants, cn() helper
│  ├─ types/                  Shared TypeScript types (e.g. trip.ts)
│  └─ utils/                  Small pure helper functions — empty until needed
├─ database/                 Supabase schema + migrations — Phase 2+
│  └─ migrations/
├─ docs/                     This documentation set
└─ public/                   Static assets
```

## Conventions

- One component per file, named after the component (`hero-section.tsx` ->
  `HeroSection`).
- `components/ui` is shadcn-managed — prefer regenerating via the CLI over
  hand-editing when possible.
- Anything that could plausibly be reused across features belongs in `lib`,
  `hooks`, `types`, or `utils` — not duplicated inline.
- Folders that are architecturally required but not yet populated
  (`agents`, `services`, `features`, `database`) carry a short `README.md`
  explaining their intended contents so the structure is self-documenting.

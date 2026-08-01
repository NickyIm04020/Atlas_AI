# Technical Decisions

## Tailwind v4, CSS-first config

`create-next-app` scaffolded Tailwind v4, which configures via
`@theme`/`@theme inline` blocks in `globals.css` instead of
`tailwind.config.ts`. Kept as-is rather than downgrading — it's the current
idiomatic setup and keeps design tokens co-located with the CSS that
consumes them.

## shadcn/ui on Base UI, not Radix

The shadcn/ui version installed at project start generates components on top
of `@base-ui/react` rather than Radix primitives. The practical difference:
polymorphic composition uses `render={<Element />}` instead of `asChild`.
Documented in [ARCHITECTURE.md](./ARCHITECTURE.md) so future component work
doesn't reach for the (incompatible) Radix pattern.

## Brand palette layered on shadcn's neutral base

Rather than hand-rolling a full design system, `shadcn init` was run with the
neutral base palette, then `--brand` (deep indigo) and `--gold` (warm amber)
tokens were added on top in `globals.css`. This keeps every shadcn primitive
correctly themed for free while still giving the product a distinct,
non-generic visual identity.

## Hero visual: SVG/CSS orbit, not WebGL globe

The spec calls for "an interactive globe or travel visuals." A full WebGL
globe (e.g. `react-globe.gl`, three.js) was judged disproportionate for
Phase 1 — it adds a heavy dependency and render cost for a marketing hero
that will likely be revisited once the product surface (interview, agents)
exists. Instead, the hero uses a Framer Motion–animated SVG orbit (rotating
rings, orbiting icons for flights/hotels/food/weather around a glowing core)
that reads as premium and "alive" at a fraction of the cost. Revisit if a
literal 3D globe becomes a priority.

## Dark mode default

The product direction favors a premium, cinematic feel, so dark is the
default theme (`next-themes` `defaultTheme="dark"`). `enableSystem` is also
on, and a manual toggle is always available in the navbar. Light mode is
fully implemented and equally polished, not an afterthought.

## Git installed mid-session

No git was present in the environment at project start. Installed via
`winget install Git.Git` with explicit product-owner approval before
initializing the repository.

## Gemini over Claude for the AI layer

Phase 2 originally planned Claude as the default provider. The product
owner explicitly asked to switch to Gemini and supplied a Gemini API key, so
`src/lib/gemini.ts` wraps the Gemini REST API (`gemini-2.5-flash`,
structured-JSON responses via `responseSchema`) instead. The interface is
provider-agnostic at the call site (`src/app/api/chat/route.ts` exposes
`mode: "interview" | "edit"` and returns typed JSON) — swapping back to
Claude or another provider later only touches `lib/gemini.ts`.

## Real Mapbox integration, not a mock

Unlike the other research services, `maps-service.ts` and the dashboard's
`TripMap` call the real Mapbox Geocoding and GL JS APIs, since the product
owner supplied a working public token. `mapbox-gl` is loaded via
`next/dynamic` with `ssr: false` on the dashboard page only, so its ~200KB+
payload never ships to the landing, interview, or research routes.

## Drag-and-drop preserves time slots, not raw order

Reordering an activity (`reorderActivities` in
`features/dashboard/itinerary-actions.ts`) reassigns the day's _existing_
start times to the activities in their new order, rather than leaving times
untouched or renumbering from scratch. Every other mutation
(`addActivity`/`updateActivity`) re-sorts a day by `startTime`, so a reorder
that didn't touch times would be silently undone by the next edit.

## Known npm audit findings (not fixed)

`npm audit` reports 3 high-severity advisories in `postcss` and `sharp`,
both **transitive dependencies bundled inside `next@16.2.12` itself**
(build-time CSS/image tooling), not dependencies this project chose
directly. `npm audit fix --force` would downgrade Next.js to `9.3.3` —
erasing the App Router and everything built on it — so it was not run.
Neither advisory is reachable at runtime here: the postcss issues concern
processing untrusted CSS/sourcemaps at build time, and the sharp/libvips
CVEs concern processing untrusted uploaded images, and this app has no
user-uploaded-image or untrusted-CSS pipeline. Correct remediation is
upgrading Next.js once a patched 16.x (or later) release ships, not a
framework downgrade.

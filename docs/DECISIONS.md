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

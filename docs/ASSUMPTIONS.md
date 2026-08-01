# Assumptions

- **AI provider**: Claude (Anthropic) is the default provider for the agent
  pipeline, behind a swappable service interface — no key is used or
  required in Phase 1.
- **Package manager**: npm (already available in the target environment;
  no pnpm/yarn install required).
- **Version control**: git is used locally; no remote has been configured.
  Commits happen after each phase is verified working.
- **Public URL sharing**: no tunnel tool (ngrok/cloudflared) is assumed
  available by default — each phase is verified via the local dev server
  URL only, per product-owner decision.
- **Data**: all research/service data is mocked until a phase explicitly
  wires up a live integration (see [FUTURE_INTEGRATIONS.md](./FUTURE_INTEGRATIONS.md)).
- **Design direction**: dark mode is the default theme (premium, cinematic
  tone), with a full light-mode implementation maintained in parallel.

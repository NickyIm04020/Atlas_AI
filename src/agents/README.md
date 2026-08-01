# Agents

Thin orchestration over `src/services`: each agent calls one or more
services, reports progress/log lines to the Zustand store as it runs, and
returns a typed result. `run-agents.ts` sequences the full pipeline
(Planner → Flights/Hotels/Restaurants/Weather/Safety/Visa/Reviews/Packing →
Transport → Decision → Budget) that powers the research dashboard.

`agent-runner.ts` is the shared helper that animates a card's progress bar
while its task is in flight and finalizes it with a summary on completion.

# Agents

Modular AI agent pipeline for trip planning: Planner → Flight, Hotel, Restaurant,
Weather, Budget, Safety, Visa, Transport, Review, Packing → Decision → Final Plan.

Each agent will be a small, independently testable module that takes trip context
in and returns a typed recommendation out. None of the agents are implemented yet
— this folder is scaffolded in Phase 1 so later phases have a clear home for them.
Agents will call into `src/services` for data (initially mocked, later live APIs).

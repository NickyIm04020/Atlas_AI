/**
 * Core trip-planning types shared across the app. Defined ahead of the
 * features that consume them (AI interview, agents, dashboards) so those
 * phases build against a stable contract instead of ad-hoc shapes.
 */

export type LuxuryLevel = "budget" | "mid-range" | "luxury";

export type WalkingTolerance = "low" | "moderate" | "high";

export interface TripPreferences {
  destination: string;
  startDate?: string;
  endDate?: string;
  travelers: number;
  budgetUsd?: number;
  interests: string[];
  foodPreferences?: string[];
  walkingTolerance?: WalkingTolerance;
  luxuryLevel?: LuxuryLevel;
  healthConstraints?: string[];
  visaStatus?: string;
  wantsShopping?: boolean;
  wantsNightlife?: boolean;
  wantsHiddenGems?: boolean;
}

export type AgentKind =
  | "planner"
  | "flight"
  | "hotel"
  | "restaurant"
  | "weather"
  | "budget"
  | "safety"
  | "visa"
  | "transport"
  | "review"
  | "packing"
  | "decision";

export interface AgentResult<T = unknown> {
  agent: AgentKind;
  summary: string;
  data: T;
  reasoning: string;
}

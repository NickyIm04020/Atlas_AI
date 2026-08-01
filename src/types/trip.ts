/**
 * Core trip-planning types shared across the app.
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

/** Fields required before the interview is allowed to generate a trip. */
export const REQUIRED_PREFERENCE_FIELDS = [
  "destination",
  "travelers",
  "budgetUsd",
  "luxuryLevel",
] as const;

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

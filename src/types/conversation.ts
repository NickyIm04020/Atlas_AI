export type ConversationRole = "user" | "assistant";

export interface ConversationMessage {
  id: string;
  role: ConversationRole;
  content: string;
  suggestions?: string[];
  createdAt: number;
  /** True when this assistant message is a connection-failure fallback, not a real reply. */
  isError?: boolean;
}

/** Structured JSON contract the interview endpoint returns. */
export interface InterviewTurnResponse {
  reply: string;
  suggestions: string[];
  extracted: Partial<import("./trip").TripPreferences>;
  readyToGenerate: boolean;
}

/** A single structured mutation the edit-chat endpoint can request. */
export type EditOperation =
  | { type: "remove_activities_by_category"; category: string }
  | { type: "remove_activity"; activityId: string }
  | {
      type: "shift_activities_time";
      direction: "earlier" | "later";
      hours: number;
    }
  | { type: "change_hotel_tier"; tier: "cheaper" | "nicer" }
  | { type: "set_budget_target"; targetUsd: number }
  | { type: "add_note"; note: string };

export interface EditTurnResponse {
  reply: string;
  operations: EditOperation[];
}

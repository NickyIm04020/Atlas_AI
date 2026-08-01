import type { AgentKind } from "./trip";

export type AgentStatus = "pending" | "running" | "done" | "error";

export interface ResearchAgentState {
  id: AgentKind;
  label: string;
  status: AgentStatus;
  progress: number; // 0-100
  logs: string[];
  summary?: string;
}

export const AGENT_PIPELINE: { id: AgentKind; label: string }[] = [
  { id: "planner", label: "Planner" },
  { id: "flight", label: "Flights" },
  { id: "hotel", label: "Hotels" },
  { id: "restaurant", label: "Restaurants" },
  { id: "weather", label: "Weather" },
  { id: "safety", label: "Safety" },
  { id: "visa", label: "Visas" },
  { id: "transport", label: "Transport" },
  { id: "review", label: "Community Reviews" },
  { id: "packing", label: "Packing" },
  { id: "budget", label: "Budget" },
  { id: "decision", label: "Decision" },
];

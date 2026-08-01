import {
  Compass,
  Plane,
  Hotel,
  UtensilsCrossed,
  CloudSun,
  ShieldCheck,
  FileCheck2,
  Route,
  MessagesSquare,
  Backpack,
  Wallet,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { AgentKind } from "@/types/trip";

export const AGENT_ICONS: Record<AgentKind, LucideIcon> = {
  planner: Compass,
  flight: Plane,
  hotel: Hotel,
  restaurant: UtensilsCrossed,
  weather: CloudSun,
  safety: ShieldCheck,
  visa: FileCheck2,
  transport: Route,
  review: MessagesSquare,
  packing: Backpack,
  budget: Wallet,
  decision: Sparkles,
};

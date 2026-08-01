"use client";

import { motion } from "framer-motion";
import type { TripPreferences } from "@/types/trip";

const TRACKED_FIELDS: (keyof TripPreferences)[] = [
  "destination",
  "travelers",
  "budgetUsd",
  "luxuryLevel",
  "interests",
  "walkingTolerance",
  "foodPreferences",
];

export function computeInterviewProgress(
  preferences: Partial<TripPreferences>,
  ready: boolean,
): number {
  if (ready) return 100;
  const filled = TRACKED_FIELDS.filter((field) => {
    const value = preferences[field];
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null && value !== "";
  }).length;
  return Math.round((filled / TRACKED_FIELDS.length) * 90);
}

export function InterviewProgress({
  preferences,
  ready,
}: {
  preferences: Partial<TripPreferences>;
  ready: boolean;
}) {
  const pct = computeInterviewProgress(preferences, ready);

  return (
    <div className="w-full">
      <div className="text-muted-foreground flex items-center justify-between text-xs">
        <span>
          {ready ? "Ready to plan your trip" : "Getting to know your trip"}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="bg-muted mt-1.5 h-1.5 w-full overflow-hidden rounded-full">
        <motion.div
          className="from-brand to-gold h-full rounded-full bg-gradient-to-r"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

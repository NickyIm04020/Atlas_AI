import type { TripPreferences } from "@/types/trip";

export const DEFAULT_TRIP_LENGTH_DAYS = 5;
export const MAX_TRIP_LENGTH_DAYS = 10;

/** The single source of truth for "how many days is this trip," used by
 * every service that needs to generate one entry per day (weather, itinerary).
 * Keeping this in one place avoids the length drifting apart between them. */
export function resolveTripLength(
  prefs: Pick<TripPreferences, "startDate" | "endDate">,
) {
  const start = prefs.startDate
    ? new Date(prefs.startDate)
    : new Date(Date.now() + 86_400_000);
  const end = prefs.endDate ? new Date(prefs.endDate) : null;
  const days = end
    ? Math.max(2, Math.round((+end - +start) / 86_400_000) + 1)
    : DEFAULT_TRIP_LENGTH_DAYS;

  return { start, days: Math.min(days, MAX_TRIP_LENGTH_DAYS) };
}

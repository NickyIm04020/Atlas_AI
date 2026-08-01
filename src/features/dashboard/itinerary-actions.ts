import type {
  Activity,
  DayPlan,
  HotelOption,
  Itinerary,
} from "@/types/itinerary";
import { computeBudget } from "@/services/budget-service";

function recalculate(itinerary: Itinerary, days: DayPlan[]): Itinerary {
  const nights = Math.max(1, days.length - 1);
  const budget = computeBudget({
    flights: itinerary.flights,
    hotel: itinerary.hotel,
    nights,
    days,
    travelers: itinerary.travelers,
    targetUsd: itinerary.budget.targetUsd,
  });
  return { ...itinerary, days, budget };
}

export function removeActivity(
  itinerary: Itinerary,
  dayNumber: number,
  activityId: string,
): Itinerary {
  const days = itinerary.days.map((d) =>
    d.dayNumber === dayNumber
      ? { ...d, activities: d.activities.filter((a) => a.id !== activityId) }
      : d,
  );
  return recalculate(itinerary, days);
}

export function addActivity(
  itinerary: Itinerary,
  dayNumber: number,
  activity: Omit<Activity, "id">,
): Itinerary {
  const days = itinerary.days.map((d) =>
    d.dayNumber === dayNumber
      ? {
          ...d,
          activities: [
            ...d.activities,
            { ...activity, id: crypto.randomUUID() },
          ].sort((a, b) => a.startTime.localeCompare(b.startTime)),
        }
      : d,
  );
  return recalculate(itinerary, days);
}

/**
 * Reorders activities by drag-and-drop. The day's existing time slots are
 * preserved and reassigned to whichever activity now occupies that position
 * — dragging "Museum" above "Lunch" makes Museum happen at Lunch's old time,
 * not at some arbitrary new time. Otherwise a later edit's re-sort-by-time
 * would silently undo the user's manual reorder.
 */
export function reorderActivities(
  itinerary: Itinerary,
  dayNumber: number,
  fromId: string,
  toId: string,
): Itinerary {
  const days = itinerary.days.map((d) => {
    if (d.dayNumber !== dayNumber || fromId === toId) return d;

    const fromIndex = d.activities.findIndex((a) => a.id === fromId);
    const toIndex = d.activities.findIndex((a) => a.id === toId);
    if (fromIndex === -1 || toIndex === -1) return d;

    const timeSlots = d.activities.map((a) => a.startTime);
    const reordered = [...d.activities];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);

    return {
      ...d,
      activities: reordered.map((activity, i) => ({
        ...activity,
        startTime: timeSlots[i],
      })),
    };
  });

  return recalculate(itinerary, days);
}

export function selectHotel(
  itinerary: Itinerary,
  hotel: HotelOption,
): Itinerary {
  const nights = Math.max(1, itinerary.days.length - 1);
  const budget = computeBudget({
    flights: itinerary.flights,
    hotel,
    nights,
    days: itinerary.days,
    travelers: itinerary.travelers,
    targetUsd: itinerary.budget.targetUsd,
  });
  return { ...itinerary, hotel, budget };
}

export function updateActivity(
  itinerary: Itinerary,
  dayNumber: number,
  activityId: string,
  patch: Partial<Activity>,
): Itinerary {
  const days = itinerary.days.map((d) =>
    d.dayNumber === dayNumber
      ? {
          ...d,
          activities: d.activities
            .map((a) => (a.id === activityId ? { ...a, ...patch } : a))
            .sort((a, b) => a.startTime.localeCompare(b.startTime)),
        }
      : d,
  );
  return recalculate(itinerary, days);
}

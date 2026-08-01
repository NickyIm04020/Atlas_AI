import type { TripPreferences } from "@/types/trip";
import type {
  Activity,
  ActivityCategory,
  CommunityInsight,
  DayPlan,
  FlightOption,
  GeoPoint,
  HotelOption,
  Itinerary,
  RestaurantOption,
  SafetyInfo,
  VisaInfo,
  WeatherForecastDay,
} from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import {
  ACTIVITY_TEMPLATES,
  luxuryMultiplier,
  pickUnused,
  seededRandom,
} from "./mock-data";
import { jitter } from "./maps-service";
import { computeBudget } from "./budget-service";
import { resolveTripLength } from "./trip-dates";

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Nudges any activity that lands on or before the previous one's start time
 * forward by 30 minutes, so two entries never render at an identical slot
 * (e.g. the midday-lunch insertion clamping into an activity's own time). */
function resolveTimeCollisions(activities: Activity[]): Activity[] {
  let previousMinutes = -1;
  return activities.map((activity) => {
    let minutes = timeToMinutes(activity.startTime);
    if (minutes <= previousMinutes) {
      minutes = previousMinutes + 30;
    }
    previousMinutes = minutes;
    return minutes === timeToMinutes(activity.startTime)
      ? activity
      : { ...activity, startTime: minutesToTime(minutes) };
  });
}

function categoriesForPreferences(prefs: TripPreferences): ActivityCategory[] {
  const cats = new Set<ActivityCategory>(["landmark", "food"]);
  const interests = (prefs.interests ?? []).map((i) => i.toLowerCase());

  if (interests.some((i) => /museum|history|art|culture/.test(i)))
    cats.add("museum");
  if (interests.some((i) => /hike|hiking|nature|outdoor|adventure/.test(i)))
    cats.add("outdoor");
  if (prefs.wantsShopping) cats.add("shopping");
  if (prefs.wantsNightlife) cats.add("nightlife");
  if (prefs.wantsHiddenGems) cats.add("hidden-gem");
  if (prefs.walkingTolerance === "low") cats.add("relaxation");

  return Array.from(cats);
}

function buildDays(
  prefs: TripPreferences,
  center: GeoPoint,
  restaurants: RestaurantOption[],
): DayPlan[] {
  const rand = seededRandom(prefs.destination + "itinerary");
  const { start, days: numDays } = resolveTripLength(prefs);

  const categories = categoriesForPreferences(prefs);
  const activitiesPerDay =
    prefs.walkingTolerance === "high"
      ? 4
      : prefs.walkingTolerance === "low"
        ? 2
        : 3;
  const multiplier = luxuryMultiplier(prefs.luxuryLevel);

  const days: DayPlan[] = [];

  for (let d = 0; d < numDays; d++) {
    const date = new Date(start);
    date.setDate(date.getDate() + d);
    const activities: Activity[] = [];
    const usedTemplatesToday = new Set<
      (typeof ACTIVITY_TEMPLATES)[ActivityCategory][number]
    >();
    let hour = 9;

    for (let a = 0; a < activitiesPerDay; a++) {
      const category = categories[(d + a) % categories.length];
      const templates = ACTIVITY_TEMPLATES[category];
      const template = pickUnused(templates, usedTemplatesToday, rand);
      usedTemplatesToday.add(template);
      const duration = 90 + Math.floor(rand() * 90);
      const cost = Math.round((15 + rand() * 45) * multiplier);

      activities.push({
        id: `activity-${d}-${a}-${Date.now()}-${Math.floor(rand() * 1000)}`,
        title: template.title,
        description: template.description,
        category,
        startTime: `${String(hour).padStart(2, "0")}:${rand() > 0.5 ? "00" : "30"}`,
        durationMinutes: duration,
        costUsd: cost,
        location: jitter(center, 1200),
        reasoning:
          category === "food"
            ? "Scheduled around a recommended local spot to fit naturally into the day."
            : `Matches your interest profile and fits comfortably within a ${prefs.walkingTolerance ?? "moderate"}-walking day.`,
      });

      hour += Math.ceil(duration / 60) + 1;

      // slot a restaurant near midday
      if (a === Math.floor(activitiesPerDay / 2) && restaurants.length) {
        const r = restaurants[(d + a) % restaurants.length];
        activities.push({
          id: `meal-${d}-${a}-${Date.now()}`,
          title: `Lunch at ${r.name}`,
          description: `${r.cuisine} — recommended for its rating and proximity to your route today.`,
          category: "food",
          startTime: `${String(Math.min(hour, 13)).padStart(2, "0")}:00`,
          durationMinutes: 60,
          costUsd: Math.round(r.priceLevel * 12 * multiplier),
          location: r.location,
          reasoning: r.reasoning,
        });
        hour += 1;
      }
    }

    activities.sort((a, b) => a.startTime.localeCompare(b.startTime));
    const collisionFree = resolveTimeCollisions(activities);

    days.push({
      date: date.toISOString().slice(0, 10),
      dayNumber: d + 1,
      activities: collisionFree,
    });
  }

  return days;
}

export interface PlannerInput {
  prefs: TripPreferences;
  center: GeoPoint;
  flights: FlightOption[];
  hotelOptions: HotelOption[];
  restaurants: RestaurantOption[];
  weather: WeatherForecastDay[];
  communityInsights: CommunityInsight[];
  safety: SafetyInfo;
  visa: VisaInfo;
  packingList: string[];
}

export async function generateItinerary(
  input: PlannerInput,
): Promise<Itinerary> {
  await randomDelay(900, 1600);

  const days = buildDays(input.prefs, input.center, input.restaurants);
  const nights = Math.max(1, days.length - 1);
  const selectedHotel = input.hotelOptions[1] ?? input.hotelOptions[0];
  const budget = computeBudget({
    flights: input.flights,
    hotel: selectedHotel,
    nights,
    days,
    travelers: input.prefs.travelers || 1,
    targetUsd: input.prefs.budgetUsd,
  });

  return {
    id: crypto.randomUUID(),
    destination: input.prefs.destination,
    startDate: days[0]?.date ?? new Date().toISOString().slice(0, 10),
    endDate:
      days[days.length - 1]?.date ?? new Date().toISOString().slice(0, 10),
    travelers: input.prefs.travelers || 1,
    days,
    hotel: selectedHotel,
    hotelOptions: input.hotelOptions,
    flights: input.flights,
    restaurants: input.restaurants,
    weather: input.weather,
    budget,
    communityInsights: input.communityInsights,
    safety: input.safety,
    visa: input.visa,
    packingList: input.packingList,
    createdAt: Date.now(),
  };
}

export const plannerService = { generateItinerary };

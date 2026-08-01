import type { TripPreferences } from "@/types/trip";
import type { GeoPoint, RestaurantOption } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { jitter } from "./maps-service";
import {
  CUISINES,
  RESTAURANT_ADJECTIVES,
  RESTAURANT_NOUNS,
  pick,
  seededRandom,
} from "./mock-data";

export async function searchRestaurants(
  prefs: TripPreferences,
  center: GeoPoint,
): Promise<RestaurantOption[]> {
  await randomDelay(1200, 2000);

  const rand = seededRandom(prefs.destination + "restaurants");
  const preferredCuisines = prefs.foodPreferences?.length
    ? prefs.foodPreferences
    : CUISINES;

  return Array.from({ length: 6 }).map((_, i) => {
    const cuisine =
      i < preferredCuisines.length
        ? preferredCuisines[i]
        : pick(CUISINES, rand);
    const priceLevel = (1 + Math.floor(rand() * 4)) as 1 | 2 | 3 | 4;
    return {
      id: `restaurant-${i}-${Date.now()}`,
      name: `${pick(RESTAURANT_ADJECTIVES, rand)} ${pick(RESTAURANT_NOUNS, rand)}`,
      cuisine,
      priceLevel,
      rating: Math.round((3.8 + rand() * 1.1) * 10) / 10,
      area: pick(
        ["Old Town", "Riverside", "Market District", "City Center"],
        rand,
      ),
      reasoning: `Matches your interest in ${cuisine.toLowerCase()} and fits a ${
        priceLevel <= 2 ? "casual" : "special-occasion"
      } budget.`,
      location: jitter(center, 1000),
    };
  });
}

export const restaurantService = { searchRestaurants };

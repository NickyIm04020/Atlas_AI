import type { TripPreferences } from "@/types/trip";
import type { GeoPoint, HotelOption } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { jitter } from "./maps-service";
import {
  HOTEL_ADJECTIVES,
  HOTEL_NOUNS,
  luxuryMultiplier,
  pick,
  seededRandom,
} from "./mock-data";

const AMENITY_POOL = [
  "Free Wi-Fi",
  "Breakfast included",
  "Rooftop terrace",
  "24h front desk",
  "Fitness center",
  "Air conditioning",
  "Airport shuttle",
  "Pool",
  "Pet friendly",
];

export async function searchHotels(
  prefs: TripPreferences,
  center: GeoPoint,
): Promise<HotelOption[]> {
  await randomDelay(1300, 2200);

  const rand = seededRandom(prefs.destination + "hotels");
  const multiplier = luxuryMultiplier(prefs.luxuryLevel);
  const basePrice = 70 + rand() * 90;

  return Array.from({ length: 3 }).map((_, i) => {
    const price = Math.round(basePrice * multiplier * (0.8 + i * 0.35));
    const rating = Math.min(5, 3.6 + i * 0.5 + rand() * 0.3);
    const amenities = Array.from(
      new Set(Array.from({ length: 4 }).map(() => pick(AMENITY_POOL, rand))),
    );
    return {
      id: `hotel-${i}-${Date.now()}`,
      name: `${pick(HOTEL_ADJECTIVES, rand)} ${pick(HOTEL_NOUNS, rand)}`,
      area:
        i === 0
          ? "Near the center"
          : i === 1
            ? "Old town"
            : "Waterfront district",
      pricePerNightUsd: price,
      rating: Math.round(rating * 10) / 10,
      amenities,
      reasoning:
        i === 0
          ? "Closest option to most of your planned activities — minimizes daily transit."
          : i === 1
            ? "Best rating-to-price balance in the area for your luxury preference."
            : "A step up in comfort, still within reach of the waterfront and old town.",
      location: jitter(center, 900),
    };
  });
}

export const hotelService = { searchHotels };

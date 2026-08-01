import type { TripPreferences } from "@/types/trip";
import type { FlightOption } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { AIRLINES, luxuryMultiplier, pick, seededRandom } from "./mock-data";

export async function searchFlights(
  prefs: TripPreferences,
): Promise<FlightOption[]> {
  await randomDelay(1400, 2400);

  const rand = seededRandom(prefs.destination + "flights");
  const basePrice = 320 + rand() * 380;
  const multiplier = luxuryMultiplier(prefs.luxuryLevel);
  const tiers: { stops: number; label: string; factor: number }[] = [
    { stops: 1, label: "value", factor: 0.85 },
    { stops: 1, label: "balanced", factor: 1 },
    { stops: 0, label: "direct", factor: 1.45 },
  ];

  return tiers.map((tier, i) => {
    const price = Math.round(basePrice * tier.factor * multiplier);
    const departHour = 6 + Math.floor(rand() * 12);
    const durationHours = 4 + Math.floor(rand() * 10);
    return {
      id: `flight-${i}-${Date.now()}`,
      airline: pick(AIRLINES, rand),
      from: "Your City",
      to: prefs.destination,
      departAt: `${String(departHour).padStart(2, "0")}:00`,
      arriveAt: `${String((departHour + durationHours) % 24).padStart(2, "0")}:${durationHours >= 24 ? "+1 " : ""}00`,
      priceUsd: price,
      stops: tier.stops,
      reasoning:
        tier.stops === 0
          ? "Direct flight — costs more but saves the most time, good fit for a shorter trip."
          : tier.factor < 1
            ? "One layover keeps this well under budget without adding much travel time."
            : "A solid balance of price and convenience for this route.",
    };
  });
}

export const flightService = { searchFlights };

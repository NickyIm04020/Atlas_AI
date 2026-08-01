import type { TripPreferences } from "@/types/trip";
import type { WeatherForecastDay } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { seededRandom } from "./mock-data";
import { resolveTripLength } from "./trip-dates";

const CONDITIONS: WeatherForecastDay["condition"][] = [
  "sunny",
  "cloudy",
  "rainy",
  "windy",
];

export async function getForecast(
  prefs: TripPreferences,
): Promise<WeatherForecastDay[]> {
  await randomDelay(900, 1600);

  const rand = seededRandom(prefs.destination + "weather");
  const baseTemp = 12 + rand() * 18;
  const { start, days } = resolveTripLength(prefs);

  return Array.from({ length: days }).map((_, i) => {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const drift = Math.sin(i) * 4;
    return {
      date: date.toISOString().slice(0, 10),
      tempHighC: Math.round(baseTemp + drift + 3),
      tempLowC: Math.round(baseTemp + drift - 4),
      condition: CONDITIONS[Math.floor(rand() * CONDITIONS.length)],
      precipitationChance: Math.round(rand() * 60),
    };
  });
}

export const weatherService = { getForecast };

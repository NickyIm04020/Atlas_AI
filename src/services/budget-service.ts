import type {
  BudgetBreakdown,
  DayPlan,
  FlightOption,
  HotelOption,
} from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";

export interface BudgetInput {
  flights: FlightOption[];
  hotel: HotelOption;
  nights: number;
  days: DayPlan[];
  travelers: number;
  targetUsd?: number;
}

export async function calculateBudget(
  input: BudgetInput,
): Promise<BudgetBreakdown> {
  await randomDelay(500, 1000);
  return computeBudget(input);
}

/** Synchronous version used for instant client-side recalculation on edits. */
export function computeBudget(input: BudgetInput): BudgetBreakdown {
  const { flights, hotel, nights, days, travelers } = input;

  const flightsCost =
    flights.reduce((sum, f) => sum + f.priceUsd, 0) * travelers;
  const hotelCost = hotel.pricePerNightUsd * nights;
  const activitiesCost =
    days.reduce(
      (sum, d) => sum + d.activities.reduce((s, a) => s + a.costUsd, 0),
      0,
    ) * travelers;
  const foodCost = days.length * travelers * 55;
  const transportCost = days.length * travelers * 12;
  const misc = Math.round((flightsCost + hotelCost + activitiesCost) * 0.08);

  const total =
    flightsCost + hotelCost + activitiesCost + foodCost + transportCost + misc;

  return {
    flights: Math.round(flightsCost),
    hotel: Math.round(hotelCost),
    food: Math.round(foodCost),
    activities: Math.round(activitiesCost),
    transport: Math.round(transportCost),
    misc,
    total: Math.round(total),
    targetUsd: input.targetUsd,
  };
}

export const budgetService = { calculateBudget, computeBudget };

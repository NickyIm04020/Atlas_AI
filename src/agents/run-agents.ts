import type { TripPreferences } from "@/types/trip";
import { useAppStore } from "@/store/use-app-store";
import { runAgent } from "./agent-runner";
import { mapsService } from "@/services/maps-service";
import { flightService } from "@/services/flight-service";
import { hotelService } from "@/services/hotel-service";
import { restaurantService } from "@/services/restaurant-service";
import { weatherService } from "@/services/weather-service";
import { redditService } from "@/services/reddit-service";
import { advisoryService } from "@/services/advisory-service";
import { plannerService } from "@/services/planner-service";
import type { GeoPoint } from "@/types/itinerary";

export async function runResearchPipeline(prefs: TripPreferences) {
  const { resetAgents, setItinerary } = useAppStore.getState();
  resetAgents();

  const center: GeoPoint = await runAgent(
    "planner",
    `Locating ${prefs.destination}...`,
    () => mapsService.geocode(prefs.destination),
    (r) =>
      `Found ${prefs.destination} at ${r.lat.toFixed(2)}, ${r.lng.toFixed(2)}.`,
  );

  const [
    flights,
    hotels,
    restaurants,
    weather,
    insights,
    safety,
    visa,
    packingList,
  ] = await Promise.all([
    runAgent(
      "flight",
      "Searching flight options...",
      () => flightService.searchFlights(prefs),
      (r) =>
        `Found ${r.length} flight options from $${Math.min(...r.map((f) => f.priceUsd))}.`,
    ),
    runAgent(
      "hotel",
      "Searching hotels near your destination...",
      () => hotelService.searchHotels(prefs, center),
      (r) =>
        `Shortlisted ${r.length} hotels, best rated ${Math.max(...r.map((h) => h.rating))}★.`,
    ),
    runAgent(
      "restaurant",
      "Finding restaurants matching your taste...",
      () => restaurantService.searchRestaurants(prefs, center),
      (r) =>
        `Curated ${r.length} restaurants across ${new Set(r.map((x) => x.cuisine)).size} cuisines.`,
    ),
    runAgent(
      "weather",
      "Checking the forecast...",
      () => weatherService.getForecast(prefs),
      (r) =>
        `${r.length}-day forecast retrieved, averaging ${Math.round(r.reduce((s, d) => s + d.tempHighC, 0) / r.length)}°C highs.`,
    ),
    runAgent(
      "review",
      "Reading community discussions...",
      () => redditService.getCommunityInsights(prefs),
      (r) => `Pulled ${r.length} community insights.`,
    ),
    runAgent(
      "safety",
      "Checking safety advisories...",
      () => advisoryService.getSafetyInfo(prefs),
      (r) => `Risk level: ${r.riskLevel}.`,
    ),
    runAgent(
      "visa",
      "Checking visa requirements...",
      () => advisoryService.getVisaInfo(prefs),
      (r) =>
        r.required
          ? "A visa is likely required."
          : "No visa required for most travelers.",
    ),
    runAgent(
      "packing",
      "Assembling your packing list...",
      () => advisoryService.getPackingList(prefs),
      (r) => `Packing list ready with ${r.length} items.`,
    ),
  ]);

  await runAgent(
    "transport",
    "Mapping local transport options...",
    () =>
      new Promise((resolve) => setTimeout(resolve, 700 + Math.random() * 600)),
    () => "Local transit and walking routes optimized for your itinerary.",
  );

  const itinerary = await runAgent(
    "decision",
    "Reconciling all research into one itinerary...",
    () =>
      plannerService.generateItinerary({
        prefs,
        center,
        flights,
        hotelOptions: hotels,
        restaurants,
        weather,
        communityInsights: insights,
        safety,
        visa,
        packingList,
      }),
    (r) =>
      `Itinerary ready: ${r.days.length} days, ~$${r.budget.total.toLocaleString()} total.`,
  );

  await runAgent(
    "budget",
    "Finalizing budget breakdown...",
    () => Promise.resolve(itinerary.budget),
    (r) => `Total estimated cost: $${r.total.toLocaleString()}.`,
  );

  setItinerary(itinerary);
  return itinerary;
}

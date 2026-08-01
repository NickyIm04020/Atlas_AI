"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/use-app-store";
import { selectHotel } from "@/features/dashboard/itinerary-actions";
import { TripHeader } from "@/features/dashboard/components/trip-header";
import { SectionCard } from "@/features/dashboard/components/section-card";
import { BudgetChart } from "@/features/dashboard/components/budget-chart";
import { DayTimeline } from "@/features/dashboard/components/day-timeline";
import { HotelCard } from "@/features/dashboard/components/hotel-card";
import { FlightsCard } from "@/features/dashboard/components/flights-card";
import { WeatherCard } from "@/features/dashboard/components/weather-card";
import { RestaurantsCard } from "@/features/dashboard/components/restaurants-card";
import {
  SafetyVisaCard,
  PackingListCard,
  CommunityInsightsCard,
} from "@/features/dashboard/components/trip-info-cards";

// mapbox-gl is a large, browser-only dependency — keep it out of the
// dashboard's initial JS payload and load it only once this section mounts.
const TripMap = dynamic(
  () =>
    import("@/features/dashboard/components/trip-map").then((m) => m.TripMap),
  {
    ssr: false,
    loading: () => (
      <div className="bg-muted h-80 w-full animate-pulse rounded-2xl" />
    ),
  },
);

export default function DashboardPage() {
  const router = useRouter();
  const itinerary = useAppStore((s) => s.itinerary);
  const updateItinerary = useAppStore((s) => s.updateItinerary);
  const hasHydrated = useAppStore((s) => s.hasHydrated);

  useEffect(() => {
    if (hasHydrated && !itinerary) router.replace("/interview");
  }, [hasHydrated, itinerary, router]);

  if (!hasHydrated || !itinerary) return null;

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-6 py-8">
      <TripHeader itinerary={itinerary} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <SectionCard title="Itinerary">
            <DayTimeline itinerary={itinerary} />
          </SectionCard>

          <SectionCard title="Map">
            <TripMap itinerary={itinerary} />
          </SectionCard>

          <SectionCard title="Restaurants">
            <RestaurantsCard restaurants={itinerary.restaurants} />
          </SectionCard>

          <SectionCard title="Community insights">
            <CommunityInsightsCard insights={itinerary.communityInsights} />
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Budget">
            <BudgetChart budget={itinerary.budget} />
          </SectionCard>

          <SectionCard title="Weather">
            <WeatherCard forecast={itinerary.weather} />
          </SectionCard>

          <SectionCard title="Hotel">
            <HotelCard
              options={itinerary.hotelOptions}
              selectedId={itinerary.hotel.id}
              onSelect={(hotel) =>
                updateItinerary((it) => selectHotel(it, hotel))
              }
            />
          </SectionCard>

          <SectionCard title="Flights">
            <FlightsCard flights={itinerary.flights} />
          </SectionCard>

          <SectionCard title="Safety & visa">
            <SafetyVisaCard itinerary={itinerary} />
          </SectionCard>

          <SectionCard title="Packing list">
            <PackingListCard items={itinerary.packingList} />
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

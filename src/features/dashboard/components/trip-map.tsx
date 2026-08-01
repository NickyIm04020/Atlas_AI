"use client";

import { useMemo, useState } from "react";
import Map, { Marker, Popup, NavigationControl } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { Hotel, MapPin, UtensilsCrossed } from "lucide-react";
import { useTheme } from "next-themes";
import type { Itinerary } from "@/types/itinerary";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

type Pin = {
  id: string;
  lat: number;
  lng: number;
  label: string;
  kind: "hotel" | "activity" | "restaurant";
};

export function TripMap({ itinerary }: { itinerary: Itinerary }) {
  const { resolvedTheme } = useTheme();
  const [active, setActive] = useState<Pin | null>(null);

  const pins = useMemo<Pin[]>(() => {
    const list: Pin[] = [
      {
        id: "hotel",
        lat: itinerary.hotel.location.lat,
        lng: itinerary.hotel.location.lng,
        label: itinerary.hotel.name,
        kind: "hotel",
      },
    ];
    itinerary.days.forEach((day) => {
      day.activities.forEach((a) => {
        list.push({
          id: a.id,
          lat: a.location.lat,
          lng: a.location.lng,
          label: a.title,
          kind: a.category === "food" ? "restaurant" : "activity",
        });
      });
    });
    return list;
  }, [itinerary]);

  if (!MAPBOX_TOKEN) {
    return (
      <div className="text-muted-foreground border-border/60 flex h-80 items-center justify-center rounded-2xl border text-sm lg:h-96 xl:h-[28rem]">
        Map unavailable — no Mapbox token configured.
      </div>
    );
  }

  return (
    <div className="border-border/60 h-80 w-full overflow-hidden rounded-2xl border lg:h-96 xl:h-[28rem]">
      <Map
        mapboxAccessToken={MAPBOX_TOKEN}
        initialViewState={{
          latitude: itinerary.hotel.location.lat,
          longitude: itinerary.hotel.location.lng,
          zoom: 12.5,
        }}
        mapStyle={
          resolvedTheme === "dark"
            ? "mapbox://styles/mapbox/dark-v11"
            : "mapbox://styles/mapbox/light-v11"
        }
        style={{ width: "100%", height: "100%" }}
      >
        <NavigationControl position="top-right" />
        {pins.map((pin) => (
          <Marker
            key={pin.id}
            latitude={pin.lat}
            longitude={pin.lng}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setActive(pin);
            }}
          >
            <button
              type="button"
              aria-label={pin.label}
              className={`focus-ring flex size-7 items-center justify-center rounded-full border-2 border-white shadow-md ${
                pin.kind === "hotel"
                  ? "bg-brand text-brand-foreground"
                  : pin.kind === "restaurant"
                    ? "bg-gold text-gold-foreground"
                    : "bg-primary text-primary-foreground"
              }`}
            >
              {pin.kind === "hotel" ? (
                <Hotel className="size-3.5" />
              ) : pin.kind === "restaurant" ? (
                <UtensilsCrossed className="size-3.5" />
              ) : (
                <MapPin className="size-3.5" />
              )}
            </button>
          </Marker>
        ))}
        {active && (
          <Popup
            latitude={active.lat}
            longitude={active.lng}
            anchor="top"
            onClose={() => setActive(null)}
            closeOnClick={false}
          >
            <span className="text-xs font-medium text-neutral-900">
              {active.label}
            </span>
          </Popup>
        )}
      </Map>
    </div>
  );
}

"use client";

import { Star } from "lucide-react";
import type { RestaurantOption } from "@/types/itinerary";

export function RestaurantsCard({
  restaurants,
}: {
  restaurants: RestaurantOption[];
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {restaurants.map((r) => (
        <div key={r.id} className="border-border/60 rounded-xl border p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">{r.name}</span>
            <span className="text-muted-foreground flex items-center gap-0.5 text-xs">
              <Star className="size-3 fill-current" />
              {r.rating}
            </span>
          </div>
          <p className="text-muted-foreground text-xs">
            {r.cuisine} · {"$".repeat(r.priceLevel)} · {r.area}
          </p>
        </div>
      ))}
    </div>
  );
}

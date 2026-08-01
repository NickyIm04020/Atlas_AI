"use client";

import { Star, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { HotelOption } from "@/types/itinerary";

export function HotelCard({
  options,
  selectedId,
  onSelect,
}: {
  options: HotelOption[];
  selectedId: string;
  onSelect: (hotel: HotelOption) => void;
}) {
  return (
    <div className="space-y-3">
      {options.map((hotel) => {
        const selected = hotel.id === selectedId;
        return (
          <button
            key={hotel.id}
            type="button"
            onClick={() => onSelect(hotel)}
            className={cn(
              "focus-ring w-full rounded-xl border p-3 text-left transition-colors",
              selected
                ? "border-brand bg-brand/5"
                : "border-border/60 hover:border-brand/30",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium">{hotel.name}</span>
                  {selected && (
                    <span className="bg-brand text-brand-foreground flex size-4 items-center justify-center rounded-full">
                      <Check className="size-2.5" />
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground text-xs">{hotel.area}</p>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium tabular-nums">
                  ${hotel.pricePerNightUsd}
                  <span className="text-muted-foreground text-xs font-normal">
                    /night
                  </span>
                </div>
                <div className="text-muted-foreground flex items-center justify-end gap-0.5 text-xs">
                  <Star className="size-3 fill-current" />
                  {hotel.rating}
                </div>
              </div>
            </div>
            <p className="text-muted-foreground mt-1.5 text-xs italic">
              {hotel.reasoning}
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {hotel.amenities.slice(0, 3).map((a) => (
                <span
                  key={a}
                  className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[10px]"
                >
                  {a}
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}

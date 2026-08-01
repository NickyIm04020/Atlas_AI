"use client";

import { Plane } from "lucide-react";
import type { FlightOption } from "@/types/itinerary";

export function FlightsCard({ flights }: { flights: FlightOption[] }) {
  return (
    <div className="space-y-3">
      {flights.map((f) => (
        <div key={f.id} className="border-border/60 rounded-xl border p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Plane className="text-brand size-3.5" />
              {f.airline}
            </div>
            <span className="text-sm font-medium tabular-nums">
              ${f.priceUsd}
            </span>
          </div>
          <div className="text-muted-foreground mt-1.5 flex items-center justify-between text-xs">
            <span>
              {f.from} → {f.to}
            </span>
            <span>
              {f.departAt} – {f.arriveAt}
            </span>
          </div>
          <p className="text-muted-foreground mt-1 text-xs">
            {f.stops === 0
              ? "Direct"
              : `${f.stops} stop${f.stops > 1 ? "s" : ""}`}
          </p>
          <p className="text-muted-foreground/80 mt-1 text-xs italic">
            {f.reasoning}
          </p>
        </div>
      ))}
    </div>
  );
}

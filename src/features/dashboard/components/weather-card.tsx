"use client";

import { Sun, Cloud, CloudRain, CloudSnow, Wind } from "lucide-react";
import type { WeatherForecastDay } from "@/types/itinerary";

const ICONS = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  snowy: CloudSnow,
  windy: Wind,
};

export function WeatherCard({ forecast }: { forecast: WeatherForecastDay[] }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {forecast.map((day) => {
        const Icon = ICONS[day.condition];
        const date = new Date(day.date + "T00:00:00");
        return (
          <div
            key={day.date}
            className="border-border/60 flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center"
          >
            <span className="text-muted-foreground text-[10px]">
              {date.toLocaleDateString(undefined, { weekday: "short" })}
            </span>
            <Icon className="text-brand size-4" />
            <span className="text-xs font-medium tabular-nums">
              {day.tempHighC}° / {day.tempLowC}°
            </span>
            {day.precipitationChance > 30 && (
              <span className="text-muted-foreground text-[10px]">
                {day.precipitationChance}% rain
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

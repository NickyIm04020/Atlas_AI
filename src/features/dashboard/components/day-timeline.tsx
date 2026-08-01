"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ActivityDialog } from "@/features/dashboard/components/activity-dialog";
import { DayActivityList } from "@/features/dashboard/components/day-activity-list";
import { useAppStore } from "@/store/use-app-store";
import { addActivity } from "@/features/dashboard/itinerary-actions";
import type { Itinerary } from "@/types/itinerary";

function formatDayLabel(dateStr: string, dayNumber: number) {
  const date = new Date(dateStr + "T00:00:00");
  const label = date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return `Day ${dayNumber} · ${label}`;
}

export function DayTimeline({ itinerary }: { itinerary: Itinerary }) {
  const [active, setActive] = useState(
    String(itinerary.days[0]?.dayNumber ?? 1),
  );
  const updateItinerary = useAppStore((s) => s.updateItinerary);

  return (
    <Tabs value={active} onValueChange={setActive}>
      <TabsList className="h-auto flex-wrap bg-transparent p-0">
        {itinerary.days.map((d) => (
          <TabsTrigger
            key={d.dayNumber}
            value={String(d.dayNumber)}
            className="data-active:bg-brand data-active:text-brand-foreground border-border/60 rounded-full border px-3 py-1.5 text-xs"
          >
            Day {d.dayNumber}
          </TabsTrigger>
        ))}
      </TabsList>

      {itinerary.days.map((day) => (
        <TabsContent
          key={day.dayNumber}
          value={String(day.dayNumber)}
          className="mt-4"
        >
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-muted-foreground text-sm font-medium">
              {formatDayLabel(day.date, day.dayNumber)}
            </h3>
            <ActivityDialog
              mode="add"
              onSave={(data) =>
                updateItinerary((it) =>
                  addActivity(it, day.dayNumber, {
                    ...data,
                    location: it.hotel.location,
                    reasoning: "Added by you.",
                  }),
                )
              }
            />
          </div>

          <DayActivityList day={day} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Save, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/use-app-store";
import { exportItineraryAsText } from "@/features/dashboard/export-itinerary";
import type { Itinerary } from "@/types/itinerary";

export function TripHeader({ itinerary }: { itinerary: Itinerary }) {
  const saveCurrentTrip = useAppStore((s) => s.saveCurrentTrip);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    const id = saveCurrentTrip();
    setSaving(false);
    if (id) {
      toast.success("Trip saved", {
        description: "You can find it in your saved trips.",
      });
    } else {
      toast.error("Couldn't save this trip.");
    }
  };

  const handleExport = () => {
    exportItineraryAsText(itinerary);
    toast.success("Itinerary exported");
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground mb-2 flex items-center gap-1.5 text-sm transition-colors"
        >
          <ArrowLeft className="size-4" />
          Home
        </Link>
        <h1 className="font-display text-3xl font-medium tracking-tight lg:text-4xl xl:text-5xl">
          {itinerary.destination}
        </h1>
        <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm lg:mt-2 lg:text-base">
          <span>
            {itinerary.startDate} – {itinerary.endDate}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3.5" />
            {itinerary.travelers} traveler{itinerary.travelers > 1 ? "s" : ""}
          </span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          className="rounded-full"
        >
          <Download className="size-3.5" />
          Export
        </Button>
        <Button
          size="sm"
          onClick={handleSave}
          disabled={saving}
          className="rounded-full"
        >
          <Save className="size-3.5" />
          Save trip
        </Button>
      </div>
    </div>
  );
}

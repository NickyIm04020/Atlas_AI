"use client";

import {
  ShieldCheck,
  FileCheck2,
  Backpack,
  MessagesSquare,
  AlertTriangle,
} from "lucide-react";
import type { Itinerary } from "@/types/itinerary";

export function SafetyVisaCard({ itinerary }: { itinerary: Itinerary }) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center gap-1.5 text-sm font-medium">
          <ShieldCheck className="text-brand size-4" />
          Safety
          {itinerary.safety.riskLevel !== "low" && (
            <AlertTriangle className="size-3.5 text-amber-500" />
          )}
        </div>
        <p className="text-muted-foreground mt-1 text-xs">
          {itinerary.safety.summary}
        </p>
        <ul className="text-muted-foreground mt-2 space-y-1 text-xs">
          {itinerary.safety.tips.map((tip, i) => (
            <li key={i} className="border-border/50 border-l pl-2">
              {tip}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="flex items-center gap-1.5 text-sm font-medium">
          <FileCheck2 className="text-brand size-4" />
          Visa
        </div>
        <p className="text-muted-foreground mt-1 text-xs">
          {itinerary.visa.summary}
        </p>
      </div>
    </div>
  );
}

export function PackingListCard({ items }: { items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-sm font-medium">
        <Backpack className="text-brand size-4" />
        Packing list
      </div>
      <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="text-muted-foreground flex items-center gap-2 text-xs"
          >
            <span className="bg-brand/50 size-1 rounded-full" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CommunityInsightsCard({
  insights,
}: {
  insights: Itinerary["communityInsights"];
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 text-sm font-medium">
        <MessagesSquare className="text-brand size-4" />
        Community insights
      </div>
      {insights.map((insight, i) => (
        <div key={i} className="border-border/60 rounded-xl border p-3">
          <p className="text-xs">{insight.summary}</p>
          <p className="text-muted-foreground mt-1 text-[10px] tracking-wide uppercase">
            {insight.source}
          </p>
        </div>
      ))}
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Trash2, MapPin, GripVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActivityDialog } from "@/features/dashboard/components/activity-dialog";
import { cn } from "@/lib/utils";
import type { Activity } from "@/types/itinerary";

const CATEGORY_LABEL: Record<string, string> = {
  landmark: "Landmark",
  museum: "Museum",
  food: "Food",
  outdoor: "Outdoor",
  shopping: "Shopping",
  nightlife: "Nightlife",
  relaxation: "Relaxation",
  "hidden-gem": "Hidden gem",
};

export function ActivityCard({
  activity,
  onDelete,
  onEdit,
  rootRef,
  dragHandleProps,
  isDragging,
  className,
  style,
}: {
  activity: Activity;
  onDelete: () => void;
  onEdit: (patch: Omit<Activity, "id" | "location" | "reasoning">) => void;
  rootRef?: (node: HTMLDivElement | null) => void;
  dragHandleProps?: Record<string, unknown>;
  isDragging?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      ref={rootRef}
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 10 }}
      style={style}
      className={cn(
        "group border-border/60 bg-card flex gap-2 rounded-2xl border p-4 lg:gap-3 lg:p-5",
        isDragging && "ring-brand/40 shadow-lg ring-2",
        className,
      )}
    >
      {dragHandleProps && (
        <button
          type="button"
          aria-label="Reorder activity"
          className="focus-ring text-muted-foreground/40 hover:text-muted-foreground -ml-1 flex shrink-0 cursor-grab touch-none items-center self-stretch active:cursor-grabbing"
          {...dragHandleProps}
        >
          <GripVertical className="size-4" />
        </button>
      )}
      <div className="text-muted-foreground w-14 shrink-0 text-right text-xs font-medium tabular-nums">
        {activity.startTime}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-sm font-medium">{activity.title}</h4>
              <Badge variant="secondary" className="text-[10px]">
                {CATEGORY_LABEL[activity.category] ?? activity.category}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1 text-sm">
              {activity.description}
            </p>
            <p className="text-muted-foreground/70 mt-1.5 text-xs italic">
              {activity.reasoning}
            </p>
            {activity.location.address && (
              <p className="text-muted-foreground/70 mt-1.5 flex items-center gap-1 text-xs">
                <MapPin className="size-3" />
                {activity.location.address.split(",").slice(0, 2).join(",")}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            <ActivityDialog mode="edit" activity={activity} onSave={onEdit} />
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Delete activity"
              onClick={onDelete}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </div>
        </div>
        <div className="text-muted-foreground mt-2 flex items-center gap-3 text-xs">
          <span>{activity.durationMinutes} min</span>
          <span>${activity.costUsd}</span>
        </div>
      </div>
    </motion.div>
  );
}

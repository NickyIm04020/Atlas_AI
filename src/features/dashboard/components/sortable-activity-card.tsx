"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ActivityCard } from "@/features/dashboard/components/activity-card";
import type { Activity } from "@/types/itinerary";

export function SortableActivityCard({
  activity,
  onDelete,
  onEdit,
}: {
  activity: Activity;
  onDelete: () => void;
  onEdit: (patch: Omit<Activity, "id" | "location" | "reasoning">) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id });

  return (
    <ActivityCard
      activity={activity}
      onDelete={onDelete}
      onEdit={onEdit}
      rootRef={setNodeRef}
      dragHandleProps={{ ...attributes, ...listeners }}
      isDragging={isDragging}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    />
  );
}

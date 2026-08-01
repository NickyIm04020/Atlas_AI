"use client";

import { AnimatePresence } from "framer-motion";
import {
  DndContext,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { SortableActivityCard } from "@/features/dashboard/components/sortable-activity-card";
import { useAppStore } from "@/store/use-app-store";
import {
  reorderActivities,
  removeActivity,
  updateActivity,
} from "@/features/dashboard/itinerary-actions";
import type { Activity, DayPlan } from "@/types/itinerary";

export function DayActivityList({ day }: { day: DayPlan }) {
  const updateItinerary = useAppStore((s) => s.updateItinerary);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    updateItinerary((it) =>
      reorderActivities(it, day.dayNumber, String(active.id), String(over.id)),
    );
  };

  if (day.activities.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">
        Nothing planned for this day yet.
      </p>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={day.activities.map((a) => a.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {day.activities.map((activity) => (
              <SortableActivityCard
                key={activity.id}
                activity={activity}
                onDelete={() =>
                  updateItinerary((it) =>
                    removeActivity(it, day.dayNumber, activity.id),
                  )
                }
                onEdit={(
                  patch: Omit<Activity, "id" | "location" | "reasoning">,
                ) =>
                  updateItinerary((it) =>
                    updateActivity(it, day.dayNumber, activity.id, patch),
                  )
                }
              />
            ))}
          </AnimatePresence>
        </div>
      </SortableContext>
    </DndContext>
  );
}

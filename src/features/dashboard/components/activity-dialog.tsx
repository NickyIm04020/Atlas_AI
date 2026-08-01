"use client";

import { useState } from "react";
import { Plus, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Activity, ActivityCategory } from "@/types/itinerary";

const CATEGORIES: ActivityCategory[] = [
  "landmark",
  "museum",
  "food",
  "outdoor",
  "shopping",
  "nightlife",
  "relaxation",
  "hidden-gem",
];

type FormState = {
  title: string;
  description: string;
  category: ActivityCategory;
  startTime: string;
  durationMinutes: number;
  costUsd: number;
};

const EMPTY: FormState = {
  title: "",
  description: "",
  category: "landmark",
  startTime: "10:00",
  durationMinutes: 90,
  costUsd: 0,
};

export function ActivityDialog({
  mode,
  activity,
  onSave,
}: {
  mode: "add" | "edit";
  activity?: Activity;
  onSave: (data: FormState) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(
    activity
      ? {
          title: activity.title,
          description: activity.description,
          category: activity.category,
          startTime: activity.startTime,
          durationMinutes: activity.durationMinutes,
          costUsd: activity.costUsd,
        }
      : EMPTY,
  );

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setForm(
        activity
          ? {
              title: activity.title,
              description: activity.description,
              category: activity.category,
              startTime: activity.startTime,
              durationMinutes: activity.durationMinutes,
              costUsd: activity.costUsd,
            }
          : EMPTY,
      );
    }
    setOpen(next);
  };

  const valid = form.title.trim().length > 0 && form.startTime.length > 0;

  const handleSave = () => {
    if (!valid) return;
    onSave(form);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          mode === "add" ? (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 rounded-full"
            />
          ) : (
            <Button variant="ghost" size="icon-sm" aria-label="Edit activity" />
          )
        }
      >
        {mode === "add" ? (
          <>
            <Plus className="size-3.5" />
            Add activity
          </>
        ) : (
          <Pencil className="size-3.5" />
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add activity" : "Edit activity"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="activity-title">Title</Label>
            <Input
              id="activity-title"
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({ ...f, title: e.target.value }))
              }
              placeholder="Visit the old town"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="activity-description">Description</Label>
            <Textarea
              id="activity-description"
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
              rows={2}
              placeholder="What makes this worth doing?"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Category</Label>
              <Select
                value={form.category}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, category: v as ActivityCategory }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c.replace("-", " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="activity-time">Start time</Label>
              <Input
                id="activity-time"
                type="time"
                value={form.startTime}
                onChange={(e) =>
                  setForm((f) => ({ ...f, startTime: e.target.value }))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="activity-duration">Duration (min)</Label>
              <Input
                id="activity-duration"
                type="number"
                min={15}
                step={15}
                value={form.durationMinutes}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    durationMinutes: Number(e.target.value) || 0,
                  }))
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="activity-cost">Cost (USD)</Label>
              <Input
                id="activity-cost"
                type="number"
                min={0}
                step={5}
                value={form.costUsd}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    costUsd: Number(e.target.value) || 0,
                  }))
                }
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!valid}>
            {mode === "add" ? "Add" : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

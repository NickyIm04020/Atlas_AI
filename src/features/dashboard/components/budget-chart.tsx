"use client";

import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { BudgetBreakdown } from "@/types/itinerary";

const SEGMENTS: {
  key: keyof BudgetBreakdown;
  label: string;
  varName: string;
}[] = [
  { key: "flights", label: "Flights", varName: "--budget-1" },
  { key: "hotel", label: "Hotel", varName: "--budget-2" },
  { key: "food", label: "Food", varName: "--budget-3" },
  { key: "activities", label: "Activities", varName: "--budget-4" },
];

export function BudgetChart({ budget }: { budget: BudgetBreakdown }) {
  const other = budget.transport + budget.misc;
  const parts = [
    ...SEGMENTS.map((s) => ({ ...s, value: budget[s.key] as number })),
    {
      key: "other" as const,
      label: "Other",
      varName: "--budget-5",
      value: other,
    },
  ];
  const total = Math.max(budget.total, 1);
  const overBudget = budget.targetUsd ? budget.total > budget.targetUsd : false;
  const underBudget = budget.targetUsd
    ? budget.total <= budget.targetUsd
    : false;

  return (
    <div className="budget-chart">
      <div className="flex h-6 w-full overflow-hidden rounded-lg">
        {parts.map((p, i) => {
          const pct = (p.value / total) * 100;
          if (pct <= 0) return null;
          return (
            <div
              key={p.key}
              className="h-full first:rounded-l-lg last:rounded-r-lg"
              style={{
                width: `${pct}%`,
                backgroundColor: `var(${p.varName})`,
                marginLeft: i === 0 ? 0 : "2px",
              }}
              title={`${p.label}: $${p.value.toLocaleString()}`}
            />
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
        {parts.map((p) => (
          <div key={p.key} className="flex items-center gap-1.5 text-xs">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: `var(${p.varName})` }}
            />
            <span className="text-muted-foreground">{p.label}</span>
            <span className="font-medium tabular-nums">
              ${p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <div className="border-border/60 mt-4 flex items-center justify-between border-t pt-3">
        <div>
          <div className="text-muted-foreground text-xs">Estimated total</div>
          <div className="font-display text-2xl font-medium tabular-nums">
            ${budget.total.toLocaleString()}
          </div>
        </div>
        {budget.targetUsd ? (
          <div
            className={`flex items-center gap-1.5 text-xs font-medium ${
              overBudget
                ? "text-destructive"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {overBudget ? (
              <AlertTriangle className="size-3.5" />
            ) : (
              <CheckCircle2 className="size-3.5" />
            )}
            {overBudget
              ? `$${(budget.total - budget.targetUsd).toLocaleString()} over your $${budget.targetUsd.toLocaleString()} target`
              : underBudget
                ? `$${(budget.targetUsd - budget.total).toLocaleString()} under your $${budget.targetUsd.toLocaleString()} target`
                : "On target"}
          </div>
        ) : null}
      </div>
    </div>
  );
}

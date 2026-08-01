"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/use-app-store";
import { runResearchPipeline } from "@/agents/run-agents";
import { AgentCard } from "@/features/research/components/agent-card";
import type { TripPreferences } from "@/types/trip";

export default function ResearchPage() {
  const router = useRouter();
  const preferences = useAppStore((s) => s.preferences);
  const agents = useAppStore((s) => s.agents);
  const itinerary = useAppStore((s) => s.itinerary);
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const started = useRef(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasHydrated || started.current) return;
    if (!preferences.destination) {
      router.replace("/interview");
      return;
    }
    started.current = true;
    runResearchPipeline(preferences as TripPreferences).catch((err) => {
      setError(
        err instanceof Error ? err.message : "Research failed unexpectedly.",
      );
      toast.error("Something went wrong while researching your trip.");
    });
  }, [hasHydrated, preferences, router]);

  if (!hasHydrated) return null;

  const overallPct = agents.length
    ? Math.round(agents.reduce((s, a) => s + a.progress, 0) / agents.length)
    : 0;
  const allDone = agents.every(
    (a) => a.status === "done" || a.status === "error",
  );

  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-6 py-10 lg:max-w-6xl lg:px-8 lg:py-14 xl:max-w-7xl">
      <div className="mx-auto max-w-xl text-center lg:max-w-2xl">
        <span className="text-brand text-xs font-medium tracking-widest uppercase lg:text-sm">
          Researching
        </span>
        <h1 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-4xl lg:mt-3 lg:text-5xl">
          Planning your trip to {preferences.destination}
        </h1>
        <p className="text-muted-foreground mt-3 text-sm lg:mt-4 lg:text-base">
          Atlas is running {agents.length} research agents in parallel — this
          usually takes under a minute.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-md lg:mt-10 lg:max-w-lg">
        <div className="text-muted-foreground flex items-center justify-between text-xs lg:text-sm">
          <span>Overall progress</span>
          <span>{overallPct}%</span>
        </div>
        <div className="bg-muted mt-1.5 h-2 w-full overflow-hidden rounded-full">
          <motion.div
            className="from-brand to-gold h-full rounded-full bg-gradient-to-r"
            animate={{ width: `${overallPct}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {error && (
        <div className="border-destructive/30 bg-destructive/5 text-destructive mx-auto mt-8 max-w-md rounded-xl border p-4 text-center text-sm">
          {error}
          <div className="mt-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/interview")}
            >
              Back to interview
            </Button>
          </div>
        </div>
      )}

      <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2 lg:mt-12 lg:max-w-5xl lg:grid-cols-3 lg:gap-4 xl:max-w-6xl xl:grid-cols-4">
        {agents.map((agent) => (
          <AgentCard key={agent.id} agent={agent} />
        ))}
      </div>

      {allDone && itinerary && !error && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Your itinerary is ready — {itinerary.days.length} days, an estimated
            ${itinerary.budget.total.toLocaleString()} total.
          </p>
          <Button
            size="lg"
            className="rounded-full px-7"
            onClick={() => router.push("/dashboard")}
          >
            <Sparkles className="size-4" />
            View my trip
          </Button>
        </motion.div>
      )}
    </div>
  );
}

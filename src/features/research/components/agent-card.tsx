"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ResearchAgentState } from "@/types/research";
import { AGENT_ICONS } from "@/features/research/agent-icons";

export function AgentCard({ agent }: { agent: ResearchAgentState }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = AGENT_ICONS[agent.id];

  return (
    <motion.div
      layout
      className={cn(
        "rounded-2xl border p-4 transition-colors",
        agent.status === "done"
          ? "border-brand/30 bg-brand/[0.04]"
          : agent.status === "running"
            ? "border-border bg-card"
            : "border-border/60 bg-card/60",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-xl",
            agent.status === "done"
              ? "bg-brand text-brand-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          {agent.status === "running" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : agent.status === "done" ? (
            <Check className="size-4" />
          ) : (
            <Icon className="size-4" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">{agent.label}</span>
            <span className="text-muted-foreground text-xs tabular-nums">
              {Math.round(agent.progress)}%
            </span>
          </div>
          <div className="bg-muted mt-1.5 h-1 w-full overflow-hidden rounded-full">
            <motion.div
              className={cn(
                "h-full rounded-full",
                agent.status === "error" ? "bg-destructive" : "bg-brand",
              )}
              animate={{ width: `${agent.progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {agent.logs.length > 0 && (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs transition-colors"
          >
            <ChevronDown
              className={cn(
                "size-3 transition-transform",
                expanded && "rotate-180",
              )}
            />
            {expanded ? "Hide log" : "View log"}
          </button>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <ul className="text-muted-foreground mt-2 space-y-1 text-xs">
                  {agent.logs.map((log, i) => (
                    <li key={i} className="border-border/50 border-l pl-2">
                      {log}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}

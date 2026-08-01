"use client";

import { motion } from "framer-motion";

export function SuggestionChips({
  suggestions,
  onSelect,
  disabled,
}: {
  suggestions: string[];
  onSelect: (value: string) => void;
  disabled?: boolean;
}) {
  if (!suggestions.length) return null;

  return (
    <div className="flex flex-wrap gap-2 pl-11">
      {suggestions.map((s, i) => (
        <motion.button
          key={s}
          type="button"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          disabled={disabled}
          onClick={() => onSelect(s)}
          className="focus-ring border-border/60 hover:border-brand/40 hover:bg-brand/5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-50"
        >
          {s}
        </motion.button>
      ))}
    </div>
  );
}

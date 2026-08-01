"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";

export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="from-brand to-brand/70 text-brand-foreground flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br">
        <Compass className="size-4" />
      </div>
      <div className="glass-light flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="bg-muted-foreground/60 size-1.5 rounded-full"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

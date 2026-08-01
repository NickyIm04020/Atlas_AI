"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Sparkles } from "lucide-react";

const PROMPTS = [
  "I want to visit Japan next spring, budget around $3,500...",
  "Somewhere warm in December, two of us, love good food...",
  "A slow two-week trip through Italy, mostly walking...",
  "First time in Peru — adventure, but not too extreme...",
];

export function HeroChatTeaser() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROMPTS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <Link
      href="/interview"
      className="focus-ring glass-light mx-auto flex w-full items-center gap-3 rounded-2xl p-2 pl-4 shadow-xl shadow-black/[0.04] transition-transform hover:scale-[1.01] active:scale-[0.99] lg:gap-4 lg:rounded-3xl lg:p-2.5 lg:pl-6"
    >
      <Sparkles className="text-brand size-4 shrink-0 lg:size-5" strokeWidth={2} />
      <div className="relative h-5 flex-1 overflow-hidden text-left lg:h-6">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-muted-foreground absolute inset-0 truncate text-sm lg:text-base"
          >
            {PROMPTS[index]}
          </motion.span>
        </AnimatePresence>
      </div>
      <span
        aria-label="Start planning"
        className="bg-primary text-primary-foreground flex size-9 shrink-0 items-center justify-center rounded-xl transition-transform hover:scale-105 lg:size-10"
      >
        <ArrowUp className="size-4 lg:size-[18px]" />
      </span>
    </Link>
  );
}

"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("mx-auto max-w-2xl text-center lg:max-w-3xl", className)}
    >
      <span className="text-brand text-xs font-medium tracking-widest uppercase lg:text-sm">
        {eyebrow}
      </span>
      <h2 className="font-display mt-3 text-3xl font-medium tracking-tight text-balance sm:text-4xl lg:mt-4 lg:text-5xl xl:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-4 text-balance lg:mt-5 lg:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

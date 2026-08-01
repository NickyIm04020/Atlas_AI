"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="border-border/60 bg-card rounded-2xl border p-5 lg:rounded-3xl lg:p-6 xl:p-7"
    >
      <div className="mb-3 flex items-center justify-between lg:mb-4">
        <h2 className="text-sm font-medium lg:text-base">{title}</h2>
        {action}
      </div>
      {children}
    </motion.section>
  );
}

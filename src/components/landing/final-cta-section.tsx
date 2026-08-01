"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="px-6 pb-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-border/60 relative mx-auto max-w-3xl overflow-hidden rounded-3xl border px-8 py-16 text-center sm:py-20"
      >
        <div className="bg-radial-fade pointer-events-none absolute inset-0" />
        <h2 className="font-display relative text-3xl font-medium tracking-tight text-balance sm:text-4xl">
          Your next trip is one conversation away
        </h2>
        <p className="text-muted-foreground relative mx-auto mt-4 max-w-md">
          Tell Atlas where you want to go — it&apos;ll handle flights, hotels,
          restaurants, routes, and everything in between.
        </p>
        <Button
          render={<Link href="/interview" />}
          nativeButton={false}
          size="lg"
          className="group relative mt-8 rounded-full px-7"
        >
          Start planning
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </motion.div>
    </section>
  );
}

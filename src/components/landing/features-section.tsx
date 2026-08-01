"use client";

import { motion } from "framer-motion";
import {
  Plane,
  Hotel,
  UtensilsCrossed,
  CloudSun,
  Wallet,
  ShieldCheck,
  Backpack,
  Route,
} from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";

const AGENTS = [
  { Icon: Plane, label: "Flights" },
  { Icon: Hotel, label: "Hotels" },
  { Icon: UtensilsCrossed, label: "Restaurants" },
  { Icon: CloudSun, label: "Weather" },
  { Icon: Wallet, label: "Budget" },
  { Icon: ShieldCheck, label: "Safety & visas" },
  { Icon: Route, label: "Transport & routes" },
  { Icon: Backpack, label: "Packing" },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="px-6 py-20 sm:py-28 lg:px-8 lg:py-32 xl:py-36"
    >
      <SectionHeading
        eyebrow="What you get"
        title="A team of specialists, working on one trip: yours"
        description="Every plan is assembled by dedicated research agents, then reconciled into a single, coherent itinerary."
      />

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 lg:mt-20 lg:max-w-5xl lg:gap-5 xl:max-w-6xl">
        {AGENTS.map(({ Icon, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="glass-light flex flex-col items-center gap-3 rounded-2xl px-4 py-8 text-center lg:gap-4 lg:rounded-3xl lg:py-10"
          >
            <div className="from-brand/15 to-gold/15 text-brand flex size-11 items-center justify-center rounded-full bg-gradient-to-br lg:size-14">
              <Icon className="size-5 lg:size-6" strokeWidth={1.75} />
            </div>
            <span className="text-sm font-medium lg:text-base">{label}</span>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="border-border/60 from-brand to-brand/80 relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border bg-gradient-to-br px-8 py-14 text-center sm:px-16 lg:mt-10 lg:max-w-5xl lg:rounded-[2rem] lg:px-20 lg:py-20 xl:max-w-6xl"
      >
        <div className="bg-radial-fade pointer-events-none absolute inset-0 opacity-40" />
        <h3 className="font-display text-brand-foreground relative text-2xl font-medium sm:text-3xl lg:text-4xl">
          Every recommendation, explained
        </h3>
        <p className="text-brand-foreground/80 relative mx-auto mt-3 max-w-lg text-sm sm:text-base lg:mt-4 lg:max-w-xl lg:text-lg">
          Atlas doesn&apos;t just tell you where to stay — it tells you why: the
          trade-offs, the routes, the timing. You stay in control of every
          decision.
        </p>
      </motion.div>
    </section>
  );
}

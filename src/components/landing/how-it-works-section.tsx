"use client";

import { motion } from "framer-motion";
import { MessageCircle, SearchCheck, MapPinned, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";

const STEPS = [
  {
    Icon: MessageCircle,
    title: "Have a conversation",
    description:
      "Tell Atlas where you want to go. It asks smart follow-ups — budget, dates, pace, food, must-sees — only what it actually needs.",
  },
  {
    Icon: SearchCheck,
    title: "It researches everything",
    description:
      "Flights, hotels, restaurants, weather, safety, visas, and community reviews — checked in parallel by specialized agents.",
  },
  {
    Icon: MapPinned,
    title: "Get a complete itinerary",
    description:
      "A day-by-day plan with routes, timing, and budget — with reasoning behind every recommendation, not just a list.",
  },
  {
    Icon: Sparkles,
    title: "Refine by chatting",
    description:
      '"I don\'t like museums." "Make it cheaper." "Less walking." The plan updates instantly, every time.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="How it works"
        title="Planning a trip should feel like talking to a great travel agent"
        description="Atlas replaces the 30 open tabs with one conversation."
      />

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.08 }}
            className="group border-border/60 bg-card hover:border-brand/30 relative rounded-2xl border p-6 transition-colors"
          >
            <span className="font-display text-muted-foreground/60 text-xs">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="bg-brand/10 text-brand mt-4 flex size-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
              <step.Icon className="size-5" strokeWidth={1.75} />
            </div>
            <h3 className="mt-4 font-medium">{step.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

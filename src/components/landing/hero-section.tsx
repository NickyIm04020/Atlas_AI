"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroOrbit } from "@/components/landing/hero-orbit";
import { HeroChatTeaser } from "@/components/landing/hero-chat-teaser";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const, delay },
  }),
};

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32"
    >
      <div className="bg-radial-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px]" />

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.span
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="glass text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
        >
          <span className="bg-gold relative flex size-1.5 rounded-full">
            <span className="bg-gold absolute inset-0 animate-ping rounded-full" />
          </span>
          An autonomous AI travel agent
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="font-display text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-6xl"
        >
          Tell Atlas where you dream of going.
          <br />
          <span className="from-brand via-brand to-gold bg-gradient-to-r bg-clip-text text-transparent">
            It plans the rest.
          </span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.2}
          variants={fadeUp}
          className="text-muted-foreground mt-6 max-w-xl text-base text-balance sm:text-lg"
        >
          No forms. A real conversation. Atlas interviews you, researches
          flights, hotels, restaurants, and hidden gems across the web, then
          builds a complete itinerary — and explains every recommendation.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.3}
          variants={fadeUp}
          className="mt-10 w-full"
        >
          <HeroChatTeaser />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.4}
          variants={fadeUp}
          className="mt-6 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button
            render={<Link href="/interview" />}
            nativeButton={false}
            size="lg"
            className="group rounded-full px-6"
          >
            Start planning
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            render={<a href="#how-it-works" />}
            nativeButton={false}
            variant="ghost"
            size="lg"
            className="text-muted-foreground flex items-center gap-2 rounded-full px-5"
          >
            <PlayCircle className="size-4" />
            See how it works
          </Button>
        </motion.div>

        <motion.p
          initial="hidden"
          animate="show"
          custom={0.5}
          variants={fadeUp}
          className="text-muted-foreground/70 mt-14 text-xs tracking-wide uppercase"
        >
          Flights · Hotels · Restaurants · Weather · Safety · Visas — researched
          automatically
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
        className="mt-16"
      >
        <HeroOrbit />
      </motion.div>
    </section>
  );
}

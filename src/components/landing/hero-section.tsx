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
      className="relative flex min-h-[86svh] flex-col justify-center overflow-hidden px-6 pt-24 pb-12 sm:min-h-[82svh] sm:pt-28 lg:min-h-[80svh] xl:min-h-[78svh] 2xl:min-h-[74svh]"
    >
      <div className="bg-radial-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] xl:h-[820px] 2xl:h-[960px]" />

      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
        <motion.span
          initial="hidden"
          animate="show"
          custom={0}
          variants={fadeUp}
          className="glass text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium lg:mb-7 lg:px-5 lg:py-2 lg:text-sm"
        >
          <span className="bg-gold relative flex size-1.5 rounded-full lg:size-2">
            <span className="bg-gold absolute inset-0 animate-ping rounded-full" />
          </span>
          An autonomous AI travel agent
        </motion.span>

        <motion.h1
          initial="hidden"
          animate="show"
          custom={0.1}
          variants={fadeUp}
          className="font-display text-[clamp(2.25rem,1.6rem+3.2vw,7rem)] leading-[1.08] font-medium tracking-tight text-balance"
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
          className="text-muted-foreground mt-6 max-w-xl text-base text-balance sm:mt-7 sm:max-w-2xl sm:text-lg lg:mt-8 lg:max-w-2xl lg:text-xl 2xl:max-w-3xl"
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
          className="mt-10 w-full max-w-xl lg:mt-11 lg:max-w-2xl"
        >
          <HeroChatTeaser />
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          custom={0.4}
          variants={fadeUp}
          className="mt-6 flex flex-col items-center gap-3 sm:flex-row lg:mt-8 lg:gap-4"
        >
          <Button
            render={<Link href="/interview" />}
            nativeButton={false}
            size="lg"
            className="group rounded-full px-6 lg:h-11 lg:px-8 lg:text-base"
          >
            Start planning
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            render={<a href="#how-it-works" />}
            nativeButton={false}
            variant="ghost"
            size="lg"
            className="text-muted-foreground flex items-center gap-2 rounded-full px-5 lg:h-11 lg:px-6 lg:text-base"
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
          className="text-muted-foreground/70 mt-12 text-xs tracking-wide uppercase sm:mt-14 lg:mt-16 lg:text-sm 2xl:mt-12"
        >
          Flights · Hotels · Restaurants · Weather · Safety · Visas — researched
          automatically
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
        className="mt-10 sm:mt-12 lg:mt-14 2xl:mt-10"
      >
        <HeroOrbit />
      </motion.div>
    </section>
  );
}

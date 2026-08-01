"use client";

import { motion } from "framer-motion";
import { Plane, Hotel, UtensilsCrossed, Sun } from "lucide-react";

const ORBIT_NODES = [
  { Icon: Plane, angle: 0, radius: 42, duration: 18 },
  { Icon: Hotel, angle: 90, radius: 42, duration: 18 },
  { Icon: UtensilsCrossed, angle: 180, radius: 42, duration: 18 },
  { Icon: Sun, angle: 270, radius: 42, duration: 18 },
];

export function HeroOrbit() {
  return (
    <div
      aria-hidden
      className="relative mx-auto flex size-[280px] items-center justify-center sm:size-[380px] lg:size-[440px] xl:size-[500px] 2xl:size-[560px]"
    >
      {/* ambient glow */}
      <div className="from-brand/40 to-gold/30 absolute size-[70%] rounded-full bg-gradient-to-br blur-[70px]" />

      {/* orbit rings */}
      {[100, 76, 52].map((size, i) => (
        <motion.div
          key={size}
          className="border-foreground/[0.08] absolute rounded-full border"
          style={{ width: `${size}%`, height: `${size}%` }}
          animate={{ rotate: 360 }}
          transition={{
            duration: 40 + i * 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* core */}
      <motion.div
        className="from-brand to-brand/70 relative z-10 flex size-24 items-center justify-center rounded-full bg-gradient-to-br shadow-[0_0_60px_-10px_var(--brand)] sm:size-28 lg:size-32 xl:size-36"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-display text-brand-foreground text-2xl font-medium sm:text-3xl lg:text-4xl">
          A
        </span>
      </motion.div>

      {/* orbiting nodes */}
      {ORBIT_NODES.map(({ Icon, angle, duration }, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration, repeat: Infinity, ease: "linear" }}
          style={{ rotate: angle }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[190%] sm:-translate-y-[210%] lg:-translate-y-[215%]">
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration, repeat: Infinity, ease: "linear" }}
              className="bg-card/90 text-foreground flex size-11 items-center justify-center rounded-2xl border border-white/10 shadow-lg backdrop-blur-md lg:size-12 xl:size-14"
            >
              <Icon className="size-5 lg:size-6" strokeWidth={1.75} />
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

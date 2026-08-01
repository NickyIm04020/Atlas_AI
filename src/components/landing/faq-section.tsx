"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/landing/section-heading";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "How is this different from a normal travel chatbot?",
    answer:
      "Atlas doesn't just answer questions — it runs a full research pipeline across flights, hotels, restaurants, weather, safety, and more, then reconciles it all into one itinerary it can explain and revise.",
  },
  {
    question: "Do I need to fill out a form?",
    answer:
      "No. You describe your trip in your own words. Atlas asks adaptive follow-up questions only when it needs more context, and stops once it has enough.",
  },
  {
    question: "Can I change the plan after it's generated?",
    answer:
      'Yes — ask for changes in plain language, like "reduce walking" or "make it more luxury," and the itinerary updates immediately.',
  },
  {
    question: "Where does the travel data come from?",
    answer:
      "Atlas is built with a modular data layer designed for live providers (flights, hotels, maps, weather, places). During early development, some sources are realistic mocks that can be swapped for live APIs without changing the product experience.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="px-6 py-20 sm:py-28 lg:px-8 lg:py-32 xl:py-36"
    >
      <SectionHeading eyebrow="FAQ" title="Good to know" />

      <div className="divide-border/60 border-border/60 bg-card mx-auto mt-12 max-w-2xl divide-y rounded-2xl border lg:mt-16 lg:max-w-3xl lg:rounded-3xl">
        {FAQS.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.question} className="px-6 lg:px-8">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="focus-ring flex w-full items-center justify-between gap-4 rounded-md py-5 text-left lg:py-6"
                aria-expanded={isOpen}
              >
                <span className="text-sm font-medium sm:text-base lg:text-lg">
                  {faq.question}
                </span>
                <Plus
                  className={cn(
                    "text-muted-foreground size-4 shrink-0 transition-transform duration-300 lg:size-5",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-muted-foreground pb-5 text-sm lg:pb-6 lg:text-base">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

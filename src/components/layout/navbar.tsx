"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { NAV_LINKS } from "@/lib/constants";
import { useScrolled } from "@/hooks/use-scrolled";

export function Navbar() {
  const scrolled = useScrolled();

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 lg:px-6 lg:pt-5"
    >
      <div
        className={`flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 lg:max-w-6xl lg:px-5 lg:py-3 ${
          scrolled ? "glass shadow-lg shadow-black/[0.03]" : "bg-transparent"
        }`}
      >
        <a href="#top" aria-label="Atlas AI home">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground rounded-full px-4 py-2 text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button
            render={<Link href="/interview" />}
            nativeButton={false}
            size="sm"
            className="group rounded-full"
          >
            Start planning
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="rounded-full"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="glass w-72 border-l">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-lg px-3 py-3 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  render={<Link href="/interview" />}
                  nativeButton={false}
                  className="mt-3 rounded-full"
                >
                  Start planning
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}

import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { OfflineBanner } from "@/components/layout/offline-banner";

export function AppHeader() {
  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 lg:max-w-7xl lg:px-8 xl:max-w-[90rem] 2xl:max-w-[110rem]">
        <Link
          href="/"
          aria-label="Atlas AI home"
          className="focus-ring rounded-md"
        >
          <Logo />
        </Link>
        <ThemeToggle />
      </div>
      <OfflineBanner />
    </header>
  );
}

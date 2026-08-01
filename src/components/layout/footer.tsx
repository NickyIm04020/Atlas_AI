import { Logo } from "@/components/layout/logo";
import { NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-border/60 border-t px-6 py-10 lg:py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row lg:max-w-6xl xl:max-w-7xl">
        <Logo />
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="text-muted-foreground/70 text-xs">
          © {new Date().getFullYear()} Atlas AI. Built as a demonstration
          project.
        </p>
      </div>
    </footer>
  );
}

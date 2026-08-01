import { Compass } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display flex items-center gap-2 font-medium tracking-tight",
        className,
      )}
    >
      <span className="from-primary to-primary/60 text-primary-foreground relative flex size-7 items-center justify-center rounded-full bg-gradient-to-br shadow-sm">
        <Compass className="size-4" strokeWidth={2.25} />
      </span>
      <span className="text-base">{SITE_NAME}</span>
    </span>
  );
}

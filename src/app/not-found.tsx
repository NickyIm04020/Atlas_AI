import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <div className="bg-brand/10 text-brand mb-6 flex size-14 items-center justify-center rounded-full">
        <Compass className="size-6" />
      </div>
      <span className="text-brand text-xs font-medium tracking-widest uppercase">
        404
      </span>
      <h1 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
        This destination doesn&apos;t exist
      </h1>
      <p className="text-muted-foreground mt-3 max-w-sm text-sm">
        The page you&apos;re looking for wandered off the map. Let&apos;s get
        you back on route.
      </p>
      <Button
        render={<Link href="/" />}
        nativeButton={false}
        className="mt-8 rounded-full px-6"
      >
        Back to home
      </Button>
    </div>
  );
}

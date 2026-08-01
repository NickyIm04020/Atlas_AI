"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <div className="bg-destructive/10 text-destructive mb-6 flex size-14 items-center justify-center rounded-full">
        <AlertTriangle className="size-6" />
      </div>
      <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
        Something went wrong
      </h1>
      <p className="text-muted-foreground mt-3 max-w-sm text-sm">
        {error.message || "An unexpected error occurred. You can try again."}
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="outline" onClick={reset} className="rounded-full px-6">
          Try again
        </Button>
        <Button
          render={<Link href="/" />}
          nativeButton={false}
          className="rounded-full px-6"
        >
          Back to home
        </Button>
      </div>
    </div>
  );
}

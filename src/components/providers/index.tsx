"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <QueryProvider>
        <MotionConfig reducedMotion="user">
          {children}
          <Toaster position="bottom-right" richColors closeButton />
        </MotionConfig>
      </QueryProvider>
    </ThemeProvider>
  );
}

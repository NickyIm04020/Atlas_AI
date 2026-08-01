"use client";

import { AnimatePresence, motion } from "framer-motion";
import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/use-online-status";

export function OfflineBanner() {
  const online = useOnlineStatus();

  return (
    <AnimatePresence>
      {!online && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="bg-destructive/10 text-destructive flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium">
            <WifiOff className="size-4" />
            You&apos;re offline — some features won&apos;t work until you
            reconnect.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

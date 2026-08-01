"use client";

import { motion } from "framer-motion";
import { Compass, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ConversationMessage } from "@/types/conversation";

export function ChatMessage({ message }: { message: ConversationMessage }) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn("flex gap-3", !isAssistant && "flex-row-reverse")}
    >
      <div
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          isAssistant
            ? "from-brand to-brand/70 text-brand-foreground bg-gradient-to-br"
            : "bg-muted text-muted-foreground",
        )}
      >
        {isAssistant ? (
          <Compass className="size-4" />
        ) : (
          <User className="size-4" />
        )}
      </div>
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[70%]",
          isAssistant
            ? "glass-light rounded-tl-sm"
            : "bg-primary text-primary-foreground rounded-tr-sm",
        )}
      >
        {message.content}
      </div>
    </motion.div>
  );
}

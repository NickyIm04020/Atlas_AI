"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ChatInput({
  onSend,
  disabled,
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
}) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="glass-light flex items-end gap-2 rounded-2xl p-2 pl-4">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          e.target.style.height = "auto";
          e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
        }}
        onKeyDown={handleKeyDown}
        rows={1}
        placeholder="Type your answer..."
        aria-label="Message Atlas"
        disabled={disabled}
        className="text-foreground placeholder:text-muted-foreground max-h-[120px] flex-1 resize-none bg-transparent py-2 text-sm outline-none disabled:opacity-60"
      />
      <Button
        type="button"
        size="icon"
        aria-label="Send message"
        disabled={disabled || !value.trim()}
        onClick={submit}
        className="shrink-0 rounded-xl"
      >
        <ArrowUp className="size-4" />
      </Button>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useInterview } from "@/features/interview/use-interview";
import { ChatMessage } from "@/features/interview/components/chat-message";
import { TypingIndicator } from "@/features/interview/components/typing-indicator";
import { SuggestionChips } from "@/features/interview/components/suggestion-chips";
import { ChatInput } from "@/features/interview/components/chat-input";
import { InterviewProgress } from "@/features/interview/components/interview-progress";

export default function InterviewPage() {
  const router = useRouter();
  const {
    messages,
    preferences,
    interviewLoading,
    interviewReady,
    sendMessage,
    retry,
  } = useInterview();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interviewLoading]);

  const lastMessage = messages[messages.length - 1];
  const canGenerate = interviewReady && Boolean(preferences.destination);

  const handleGenerate = () => {
    if (!canGenerate) {
      toast.error("Tell Atlas a bit more before generating your trip.");
      return;
    }
    router.push("/research");
  };

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6 lg:max-w-3xl lg:px-6 lg:py-8">
      <div className="mb-4 flex items-center justify-between gap-4 lg:mb-6">
        <Link
          href="/"
          className="focus-ring text-muted-foreground hover:text-foreground flex items-center gap-1.5 rounded-md text-sm transition-colors"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>
      </div>

      <InterviewProgress preferences={preferences} ready={interviewReady} />

      <div className="mt-6 flex-1 space-y-5 pb-6">
        {messages.map((m) => (
          <div key={m.id} className="space-y-2">
            <ChatMessage message={m} />
            {m.isError && m.id === lastMessage?.id && !interviewLoading && (
              <div className="pl-11">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={retry}
                  className="focus-ring rounded-full"
                >
                  <RotateCcw className="size-3.5" />
                  Try again
                </Button>
              </div>
            )}
            {m.role === "assistant" &&
              !m.isError &&
              m.id === lastMessage?.id &&
              !interviewLoading && (
                <SuggestionChips
                  suggestions={m.suggestions ?? []}
                  onSelect={sendMessage}
                />
              )}
          </div>
        ))}
        {interviewLoading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-4 space-y-3">
        {canGenerate && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={handleGenerate}
              size="lg"
              className="group w-full rounded-2xl"
            >
              <Sparkles className="size-4" />
              Generate My Trip
            </Button>
          </motion.div>
        )}
        <ChatInput onSend={sendMessage} disabled={interviewLoading} />
      </div>
    </div>
  );
}

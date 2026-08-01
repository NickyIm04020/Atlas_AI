"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAppStore } from "@/store/use-app-store";
import type {
  ConversationMessage,
  InterviewTurnResponse,
} from "@/types/conversation";

const CONNECTION_ERROR_TEXT =
  "I'm having trouble connecting right now. Check your connection and try again.";

async function callInterviewApi(
  messages: ConversationMessage[],
  preferences: Record<string, unknown>,
): Promise<InterviewTurnResponse> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mode: "interview", messages, preferences }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      body.error ?? "The interview assistant is unavailable right now.",
    );
  }
  return res.json();
}

const KICKOFF_MESSAGE: ConversationMessage = {
  id: "kickoff",
  role: "user",
  content: "Begin the interview by asking your first question about my trip.",
  createdAt: 0,
};

export function useInterview() {
  const messages = useAppStore((s) => s.messages);
  const preferences = useAppStore((s) => s.preferences);
  const interviewLoading = useAppStore((s) => s.interviewLoading);
  const interviewReady = useAppStore((s) => s.interviewReady);
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const addMessage = useAppStore((s) => s.addMessage);
  const removeMessage = useAppStore((s) => s.removeMessage);
  const setPreferences = useAppStore((s) => s.setPreferences);
  const setInterviewLoading = useAppStore((s) => s.setInterviewLoading);
  const setInterviewReady = useAppStore((s) => s.setInterviewReady);

  const initialized = useRef(false);

  const runTurn = useCallback(
    async (history: ConversationMessage[]) => {
      setInterviewLoading(true);
      try {
        const result = await callInterviewApi(history, preferences);
        addMessage({
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.reply,
          suggestions: result.suggestions,
          createdAt: Date.now(),
        });
        setPreferences(result.extracted);
        setInterviewReady(result.readyToGenerate);
      } catch (err) {
        console.error("[interview] turn failed", err);
        addMessage({
          id: crypto.randomUUID(),
          role: "assistant",
          content: CONNECTION_ERROR_TEXT,
          createdAt: Date.now(),
          isError: true,
        });
      } finally {
        setInterviewLoading(false);
      }
    },
    [
      preferences,
      addMessage,
      setPreferences,
      setInterviewLoading,
      setInterviewReady,
    ],
  );

  const initialize = useCallback(() => {
    if (!hasHydrated || initialized.current || messages.length > 0) return;
    initialized.current = true;
    runTurn([KICKOFF_MESSAGE]);
  }, [hasHydrated, messages.length, runTurn]);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || interviewLoading) return;

      const userMessage: ConversationMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        createdAt: Date.now(),
      };
      addMessage(userMessage);
      runTurn([...useAppStore.getState().messages, userMessage]);
    },
    [interviewLoading, addMessage, runTurn],
  );

  const retry = useCallback(() => {
    const current = useAppStore.getState().messages;
    const last = current[current.length - 1];
    if (!last?.isError) return;

    removeMessage(last.id);
    const remaining = current.slice(0, -1);
    const lastUserMessage = [...remaining]
      .reverse()
      .find((m) => m.role === "user");
    runTurn(lastUserMessage ? remaining : [KICKOFF_MESSAGE]);
  }, [removeMessage, runTurn]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return {
    messages,
    preferences,
    interviewLoading,
    interviewReady,
    sendMessage,
    retry,
  };
}

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TripPreferences, AgentKind } from "@/types/trip";
import type { ConversationMessage } from "@/types/conversation";
import type { ResearchAgentState } from "@/types/research";
import type { Itinerary, SavedTrip } from "@/types/itinerary";
import { AGENT_PIPELINE } from "@/types/research";

function freshAgents(): ResearchAgentState[] {
  return AGENT_PIPELINE.map(({ id, label }) => ({
    id,
    label,
    status: "pending" as const,
    progress: 0,
    logs: [],
  }));
}

export type Units = "metric" | "imperial";

interface AppState {
  // --- Interview ---
  messages: ConversationMessage[];
  preferences: Partial<TripPreferences>;
  interviewLoading: boolean;
  interviewReady: boolean;
  addMessage: (message: ConversationMessage) => void;
  removeMessage: (id: string) => void;
  setPreferences: (partial: Partial<TripPreferences>) => void;
  setInterviewLoading: (loading: boolean) => void;
  setInterviewReady: (ready: boolean) => void;
  resetInterview: () => void;

  // --- Research ---
  agents: ResearchAgentState[];
  setAgent: (id: AgentKind, patch: Partial<ResearchAgentState>) => void;
  appendAgentLog: (id: AgentKind, line: string) => void;
  resetAgents: () => void;

  // --- Active trip ---
  itinerary: Itinerary | null;
  setItinerary: (itinerary: Itinerary) => void;
  updateItinerary: (updater: (itinerary: Itinerary) => Itinerary) => void;
  clearItinerary: () => void;

  // --- Saved trips ---
  savedTrips: SavedTrip[];
  saveCurrentTrip: (name?: string) => string | null;
  deleteSavedTrip: (id: string) => void;
  loadSavedTrip: (id: string) => void;

  // --- Settings ---
  units: Units;
  setUnits: (units: Units) => void;

  // --- Hydration ---
  hasHydrated: boolean;
  setHasHydrated: (hydrated: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      messages: [],
      preferences: {},
      interviewLoading: false,
      interviewReady: false,
      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),
      removeMessage: (id) =>
        set((state) => ({
          messages: state.messages.filter((m) => m.id !== id),
        })),
      setPreferences: (partial) =>
        set((state) => ({
          preferences: { ...state.preferences, ...partial },
        })),
      setInterviewLoading: (loading) => set({ interviewLoading: loading }),
      setInterviewReady: (ready) => set({ interviewReady: ready }),
      resetInterview: () =>
        set({
          messages: [],
          preferences: {},
          interviewLoading: false,
          interviewReady: false,
        }),

      agents: freshAgents(),
      setAgent: (id, patch) =>
        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === id ? { ...a, ...patch } : a,
          ),
        })),
      appendAgentLog: (id, line) =>
        set((state) => ({
          agents: state.agents.map((a) =>
            a.id === id ? { ...a, logs: [...a.logs, line] } : a,
          ),
        })),
      resetAgents: () => set({ agents: freshAgents() }),

      itinerary: null,
      setItinerary: (itinerary) => set({ itinerary }),
      updateItinerary: (updater) =>
        set((state) =>
          state.itinerary ? { itinerary: updater(state.itinerary) } : state,
        ),
      clearItinerary: () => set({ itinerary: null }),

      savedTrips: [],
      saveCurrentTrip: (name) => {
        const { itinerary, preferences, savedTrips } = get();
        if (!itinerary) return null;
        const existing = savedTrips.find(
          (t) => t.itinerary.id === itinerary.id,
        );
        const savedTrip: SavedTrip = {
          id: existing?.id ?? crypto.randomUUID(),
          name: name?.trim() || `${itinerary.destination} Trip`,
          itinerary,
          preferences: preferences as TripPreferences,
          savedAt: Date.now(),
        };
        set({
          savedTrips: existing
            ? savedTrips.map((t) => (t.id === existing.id ? savedTrip : t))
            : [savedTrip, ...savedTrips],
        });
        return savedTrip.id;
      },
      deleteSavedTrip: (id) =>
        set((state) => ({
          savedTrips: state.savedTrips.filter((t) => t.id !== id),
        })),
      loadSavedTrip: (id) => {
        const trip = get().savedTrips.find((t) => t.id === id);
        if (!trip) return;
        set({ itinerary: trip.itinerary, preferences: trip.preferences });
      },

      units: "metric",
      setUnits: (units) => set({ units }),

      hasHydrated: false,
      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: "atlas-ai-store",
      partialize: (state) => ({
        messages: state.messages,
        preferences: state.preferences,
        interviewReady: state.interviewReady,
        itinerary: state.itinerary,
        savedTrips: state.savedTrips,
        units: state.units,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { callGemini } from "@/lib/gemini";
import type {
  ConversationMessage,
  EditTurnResponse,
  InterviewTurnResponse,
} from "@/types/conversation";
import type { TripPreferences } from "@/types/trip";

const INTERVIEW_SCHEMA = {
  type: "OBJECT",
  properties: {
    reply: { type: "STRING" },
    suggestions: { type: "ARRAY", items: { type: "STRING" } },
    readyToGenerate: { type: "BOOLEAN" },
    extracted: {
      type: "OBJECT",
      properties: {
        destination: { type: "STRING" },
        startDate: { type: "STRING" },
        endDate: { type: "STRING" },
        travelers: { type: "INTEGER" },
        budgetUsd: { type: "NUMBER" },
        interests: { type: "ARRAY", items: { type: "STRING" } },
        foodPreferences: { type: "ARRAY", items: { type: "STRING" } },
        walkingTolerance: { type: "STRING", enum: ["low", "moderate", "high"] },
        luxuryLevel: {
          type: "STRING",
          enum: ["budget", "mid-range", "luxury"],
        },
        healthConstraints: { type: "ARRAY", items: { type: "STRING" } },
        visaStatus: { type: "STRING" },
        wantsShopping: { type: "BOOLEAN" },
        wantsNightlife: { type: "BOOLEAN" },
        wantsHiddenGems: { type: "BOOLEAN" },
      },
    },
  },
  required: ["reply", "suggestions", "readyToGenerate", "extracted"],
};

const EDIT_SCHEMA = {
  type: "OBJECT",
  properties: {
    reply: { type: "STRING" },
    operations: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          type: {
            type: "STRING",
            enum: [
              "remove_activities_by_category",
              "remove_activity",
              "shift_activities_time",
              "change_hotel_tier",
              "set_budget_target",
              "add_note",
            ],
          },
          category: { type: "STRING" },
          activityId: { type: "STRING" },
          direction: { type: "STRING", enum: ["earlier", "later"] },
          hours: { type: "NUMBER" },
          tier: { type: "STRING", enum: ["cheaper", "nicer"] },
          targetUsd: { type: "NUMBER" },
          note: { type: "STRING" },
        },
        required: ["type"],
      },
    },
  },
  required: ["reply", "operations"],
};

const INTERVIEW_CATEGORIES: (keyof TripPreferences)[] = [
  "destination",
  "startDate",
  "endDate",
  "travelers",
  "budgetUsd",
  "interests",
  "foodPreferences",
  "walkingTolerance",
  "luxuryLevel",
  "wantsShopping",
  "wantsNightlife",
  "wantsHiddenGems",
];

// Loose but bounded — this is a proxy in front of a paid LLM API, so the
// goal is capping abuse (huge payloads, unbounded history) rather than
// strictly typing every preference field.
const messageSchema = z.object({
  id: z.string().max(200),
  role: z.enum(["user", "assistant"]),
  content: z.string().min(1).max(4000),
  suggestions: z.array(z.string().max(200)).max(10).optional(),
  createdAt: z.number(),
  isError: z.boolean().optional(),
});

const interviewRequestSchema = z.object({
  mode: z.literal("interview"),
  messages: z.array(messageSchema).min(1).max(60),
  preferences: z.record(z.string(), z.unknown()).default({}),
});

const editRequestSchema = z.object({
  mode: z.literal("edit"),
  message: z.string().min(1).max(2000),
  itinerarySummary: z.unknown(),
});

function interviewSystemInstruction(known: Partial<TripPreferences>) {
  return `You are Atlas, an autonomous AI travel agent conducting a warm, natural-language intake interview.

Ask ONE short, friendly follow-up question at a time — never a list of questions. Fields worth learning about, roughly in priority order: ${INTERVIEW_CATEGORIES.join(", ")}.

Known so far (JSON): ${JSON.stringify(known)}

Rules:
- Always return the FULL merged preferences (known fields + anything new from this message) in "extracted" — never omit previously known fields.
- Keep "reply" under 40 words, conversational, never robotic.
- Always include 2-4 short "suggestions" as quick-reply chips relevant to your question (e.g. budget question -> ["$1,500","$3,000","$5,000+"]).
- Set "readyToGenerate" to true once you have at minimum: destination, travelers, budgetUsd, and luxuryLevel, plus at least one interest — OR the user clearly signals they want to proceed now. When true, "reply" should be a warm confirmation summary instead of a new question, and do not ask anything further.
- Never invent information the user didn't provide or imply.`;
}

function editSystemInstruction(itinerarySummary: unknown) {
  return `You are Atlas's itinerary editing assistant. The user is looking at their generated trip and typing free-form change requests (e.g. "I don't like museums", "cheaper hotel", "move everything to evening").

Current itinerary summary (JSON): ${JSON.stringify(itinerarySummary)}

Respond with a short, conversational "reply" confirming what you're doing, and a list of structured "operations" from the allowed set that the app will apply deterministically:
- remove_activities_by_category {category}: category must be one of landmark, museum, food, outdoor, shopping, nightlife, relaxation, hidden-gem
- remove_activity {activityId}
- shift_activities_time {direction: earlier|later, hours}
- change_hotel_tier {tier: cheaper|nicer}
- set_budget_target {targetUsd}
- add_note {note}

Only emit operations you're confident map to the request. If nothing matches, explain briefly in "reply" and return an empty operations array. Never fabricate activityId values you weren't given.`;
}

function toGeminiContents(messages: ConversationMessage[]) {
  return messages.map((m) => ({
    role: m.role === "assistant" ? ("model" as const) : ("user" as const),
    parts: [{ text: m.content }],
  }));
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const mode = (body as { mode?: unknown })?.mode;
  if (mode !== "interview" && mode !== "edit") {
    return NextResponse.json(
      { error: "mode must be 'interview' or 'edit'" },
      { status: 400 },
    );
  }

  try {
    if (mode === "interview") {
      const parsed = interviewRequestSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message ?? "Invalid request" },
          { status: 400 },
        );
      }
      const { messages, preferences } = parsed.data;
      const result = await callGemini<InterviewTurnResponse>({
        systemInstruction: interviewSystemInstruction(
          preferences as Partial<TripPreferences>,
        ),
        contents: toGeminiContents(messages),
        responseSchema: INTERVIEW_SCHEMA,
      });
      return NextResponse.json(result);
    }

    const parsed = editRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }
    const { message, itinerarySummary } = parsed.data;
    const result = await callGemini<EditTurnResponse>({
      systemInstruction: editSystemInstruction(itinerarySummary),
      contents: [{ role: "user", parts: [{ text: message }] }],
      responseSchema: EDIT_SCHEMA,
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("[/api/chat]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 },
    );
  }
}

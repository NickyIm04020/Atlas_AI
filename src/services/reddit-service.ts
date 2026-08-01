import type { TripPreferences } from "@/types/trip";
import type { CommunityInsight } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { seededRandom, pick } from "./mock-data";

const TEMPLATES = [
  (dest: string) =>
    `Most-upvoted advice for ${dest}: skip the main strip on weekends, it's tourist-priced and crowded.`,
  (dest: string) =>
    `A recurring tip from locals in r/travel threads about ${dest}: book the popular spots at least a few days ahead in peak season.`,
  (dest: string) =>
    `Frequently mentioned in community threads: the best views in ${dest} are free, just outside the ticketed viewpoints.`,
  (dest: string) =>
    `Common warning across forums: watch for the seasonal closures in ${dest} — always double-check opening hours the day before.`,
  (dest: string) =>
    `Well-reviewed by past visitors: public transit in ${dest} is cheaper and often faster than taxis for short hops.`,
];

export async function getCommunityInsights(
  prefs: TripPreferences,
): Promise<CommunityInsight[]> {
  await randomDelay(1000, 1800);

  const rand = seededRandom(prefs.destination + "reddit");
  const count = 3;
  const used = new Set<number>();
  const insights: CommunityInsight[] = [];

  while (insights.length < count) {
    const idx = Math.floor(rand() * TEMPLATES.length);
    if (used.has(idx)) continue;
    used.add(idx);
    insights.push({
      title: `Community tip #${insights.length + 1}`,
      summary: TEMPLATES[idx](prefs.destination),
      source: pick(
        [
          "r/travel",
          "r/solotravel",
          "r/" + prefs.destination.replace(/\s+/g, ""),
        ],
        rand,
      ),
    });
  }

  return insights;
}

export const redditService = { getCommunityInsights };

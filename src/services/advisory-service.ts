import type { TripPreferences } from "@/types/trip";
import type { SafetyInfo, VisaInfo } from "@/types/itinerary";
import { randomDelay } from "@/lib/delay";
import { seededRandom } from "./mock-data";

export async function getSafetyInfo(
  prefs: TripPreferences,
): Promise<SafetyInfo> {
  await randomDelay(700, 1300);
  const rand = seededRandom(prefs.destination + "safety");
  const risk = rand();
  const riskLevel: SafetyInfo["riskLevel"] =
    risk < 0.6 ? "low" : risk < 0.85 ? "moderate" : "elevated";

  return {
    riskLevel,
    summary:
      riskLevel === "low"
        ? `${prefs.destination} is generally considered safe for travelers — standard precautions apply.`
        : riskLevel === "moderate"
          ? `${prefs.destination} is safe in tourist areas, with some pickpocketing risk in crowded spots.`
          : `${prefs.destination} requires extra awareness in specific districts — stick to well-traveled areas after dark.`,
    tips: [
      "Keep a digital copy of your passport and travel documents.",
      "Register with your embassy's travel program if visiting for an extended stay.",
      riskLevel === "low"
        ? "No unusual precautions needed beyond normal city awareness."
        : "Avoid displaying valuables openly in crowded transit areas.",
    ],
  };
}

export async function getVisaInfo(prefs: TripPreferences): Promise<VisaInfo> {
  await randomDelay(600, 1100);
  if (
    prefs.visaStatus &&
    /citizen|passport|have|no visa/i.test(prefs.visaStatus)
  ) {
    return {
      required: false,
      summary: `Based on what you told us, no additional visa should be required for ${prefs.destination}.`,
    };
  }
  const rand = seededRandom(prefs.destination + "visa");
  const required = rand() > 0.4;
  return {
    required,
    summary: required
      ? `A tourist visa or e-visa is likely required for ${prefs.destination} — apply at least 2-3 weeks ahead.`
      : `Most travelers can enter ${prefs.destination} visa-free for short stays — verify against your specific passport.`,
  };
}

export async function getPackingList(
  prefs: TripPreferences,
): Promise<string[]> {
  await randomDelay(600, 1200);
  const base = [
    "Passport & travel documents",
    "Phone charger & adapter",
    "Comfortable walking shoes",
    "Reusable water bottle",
  ];
  const extras: string[] = [];
  if (prefs.walkingTolerance === "high")
    extras.push("Blister plasters", "Compression socks");
  if (prefs.wantsNightlife) extras.push("An outfit for evenings out");
  if (prefs.wantsHiddenGems || prefs.interests?.includes("photography"))
    extras.push("Portable power bank for your camera/phone");
  if (prefs.luxuryLevel === "luxury")
    extras.push("Formal outfit for upscale dinners");
  extras.push("Light rain jacket (weather can shift)");
  return [...base, ...extras];
}

export const advisoryService = { getSafetyInfo, getVisaInfo, getPackingList };

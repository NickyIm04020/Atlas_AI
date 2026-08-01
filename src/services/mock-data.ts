import type { LuxuryLevel } from "@/types/trip";
import type { ActivityCategory } from "@/types/itinerary";

/** Simple deterministic hash so the same destination always yields the same "flavor" of mock data within a session. */
export function seededRandom(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return () => {
    h = (Math.imul(31, h) + 1) | 0;
    return ((h >>> 0) % 10_000) / 10_000;
  };
}

export const AIRLINES = [
  "Meridian Air",
  "Northwind Airways",
  "Skyline Express",
  "Horizon Atlantic",
  "Compass Airlines",
  "Aurora Jet",
];

export const HOTEL_ADJECTIVES = [
  "Grand",
  "Boutique",
  "Riverside",
  "The Merchant",
  "Old Town",
  "Skyline",
  "Garden",
  "Harbor View",
];

export const HOTEL_NOUNS = [
  "Hotel",
  "Residence",
  "Inn",
  "Suites",
  "House",
  "Lodge",
];

export const CUISINES = [
  "Local & Regional",
  "Street Food",
  "Seafood",
  "Farm-to-table",
  "Noodle House",
  "Fine Dining",
  "Vegetarian",
  "Bakery & Café",
];

export const RESTAURANT_ADJECTIVES = [
  "Little",
  "The",
  "Blue",
  "Golden",
  "Corner",
  "Market",
  "Old",
];

export const RESTAURANT_NOUNS = [
  "Kitchen",
  "Table",
  "House",
  "Spoon",
  "Garden",
  "Stall",
  "Bistro",
];

export const ACTIVITY_TEMPLATES: Record<
  ActivityCategory,
  { title: string; description: string }[]
> = {
  landmark: [
    {
      title: "Walk the historic old quarter",
      description:
        "Wander the winding streets of the old town, past centuries-old façades and quiet courtyards.",
    },
    {
      title: "Visit the main viewpoint",
      description:
        "Take in a panoramic view of the city from its best-known lookout.",
    },
    {
      title: "Tour the old cathedral",
      description:
        "The city's most iconic landmark — worth the visit even if you're not religious.",
    },
  ],
  museum: [
    {
      title: "Explore the national museum",
      description: "A deep dive into the region's history, art, and culture.",
    },
    {
      title: "Tour the contemporary art gallery",
      description: "Rotating exhibits from local and international artists.",
    },
  ],
  food: [
    {
      title: "Food market crawl",
      description:
        "Sample local specialties across a handful of stalls with a local guide.",
    },
    {
      title: "Traditional cooking class",
      description:
        "Learn to make a regional dish from a local chef, then eat what you make.",
    },
    {
      title: "Street food tasting walk",
      description: "A guided loop through the stalls locals actually queue at.",
    },
  ],
  outdoor: [
    {
      title: "Hike to the ridge trail",
      description:
        "A scenic trail with sweeping views — most rewarding earlier in the day, before the heat builds.",
    },
    {
      title: "Bike the waterfront path",
      description: "An easy, flat ride along the water with plenty of stops.",
    },
  ],
  shopping: [
    {
      title: "Browse the artisan district",
      description:
        "Independent boutiques and craft workshops worth a slow wander.",
    },
    {
      title: "Browse the weekend market",
      description:
        "Local makers, secondhand finds, and a genuinely local crowd.",
    },
  ],
  nightlife: [
    {
      title: "Rooftop bar with a view",
      description:
        "A relaxed spot overlooking the city — best after dark, when it lights up.",
    },
    {
      title: "Live music in the arts quarter",
      description: "Small venues with local bands most nights of the week.",
    },
  ],
  relaxation: [
    {
      title: "Slow hour at a local café",
      description:
        "A deliberately unplanned block of time — read, people-watch, recharge.",
    },
    {
      title: "Afternoon at the public gardens",
      description: "Shaded paths and a bench with a view — no agenda.",
    },
  ],
  "hidden-gem": [
    {
      title: "Off-the-map neighborhood walk",
      description:
        "A residential pocket most visitors skip, recommended by locals online.",
    },
    {
      title: "The spot only locals know",
      description:
        "Barely mentioned online, but the kind of place that makes a trip memorable.",
    },
  ],
};

export function luxuryMultiplier(level: LuxuryLevel | undefined) {
  switch (level) {
    case "budget":
      return 0.6;
    case "luxury":
      return 2.1;
    default:
      return 1;
  }
}

export function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length) % arr.length];
}

/** Like pick(), but avoids a value already in `exclude` when an alternative exists. */
export function pickUnused<T>(
  arr: T[],
  exclude: Set<T>,
  rand: () => number,
): T {
  const available = arr.filter((item) => !exclude.has(item));
  return available.length > 0 ? pick(available, rand) : pick(arr, rand);
}

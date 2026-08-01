export interface GeoPoint {
  lat: number;
  lng: number;
  address?: string;
}

export type ActivityCategory =
  | "landmark"
  | "museum"
  | "food"
  | "outdoor"
  | "shopping"
  | "nightlife"
  | "relaxation"
  | "hidden-gem";

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  startTime: string; // "HH:mm"
  durationMinutes: number;
  costUsd: number;
  location: GeoPoint;
  reasoning: string;
}

export interface DayPlan {
  date: string; // ISO date
  dayNumber: number;
  activities: Activity[];
}

export interface HotelOption {
  id: string;
  name: string;
  area: string;
  pricePerNightUsd: number;
  rating: number;
  amenities: string[];
  reasoning: string;
  location: GeoPoint;
}

export interface FlightOption {
  id: string;
  airline: string;
  from: string;
  to: string;
  departAt: string;
  arriveAt: string;
  priceUsd: number;
  stops: number;
  reasoning: string;
}

export interface RestaurantOption {
  id: string;
  name: string;
  cuisine: string;
  priceLevel: 1 | 2 | 3 | 4;
  rating: number;
  area: string;
  reasoning: string;
  location: GeoPoint;
}

export interface WeatherForecastDay {
  date: string;
  tempHighC: number;
  tempLowC: number;
  condition: "sunny" | "cloudy" | "rainy" | "snowy" | "windy";
  precipitationChance: number;
}

export interface BudgetBreakdown {
  flights: number;
  hotel: number;
  food: number;
  activities: number;
  transport: number;
  misc: number;
  total: number;
  targetUsd?: number;
}

export interface CommunityInsight {
  title: string;
  summary: string;
  source: string;
}

export interface SafetyInfo {
  summary: string;
  tips: string[];
  riskLevel: "low" | "moderate" | "elevated";
}

export interface VisaInfo {
  required: boolean;
  summary: string;
}

export interface Itinerary {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  days: DayPlan[];
  hotel: HotelOption;
  hotelOptions: HotelOption[];
  flights: FlightOption[];
  restaurants: RestaurantOption[];
  weather: WeatherForecastDay[];
  budget: BudgetBreakdown;
  communityInsights: CommunityInsight[];
  safety: SafetyInfo;
  visa: VisaInfo;
  packingList: string[];
  createdAt: number;
}

export interface SavedTrip {
  id: string;
  name: string;
  itinerary: Itinerary;
  preferences: import("./trip").TripPreferences;
  savedAt: number;
}

import type { GeoPoint } from "@/types/itinerary";

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

/**
 * Real Mapbox geocoding — the one service in this layer that isn't mocked,
 * since a public Mapbox token is safe to call directly from the client.
 */
export async function geocode(query: string): Promise<GeoPoint> {
  if (!MAPBOX_TOKEN) {
    throw new Error("NEXT_PUBLIC_MAPBOX_TOKEN is not configured");
  }

  const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
    query,
  )}.json?access_token=${MAPBOX_TOKEN}&limit=1`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Geocoding failed for "${query}"`);
  const data = await res.json();
  const feature = data.features?.[0];
  if (!feature) throw new Error(`No results for "${query}"`);

  const [lng, lat] = feature.center as [number, number];
  return { lat, lng, address: feature.place_name as string };
}

/** Offsets a base point by a small random amount so activity pins don't stack. */
export function jitter(point: GeoPoint, meters = 800): GeoPoint {
  const deltaLat = (Math.random() - 0.5) * (meters / 111_000);
  const deltaLng =
    (Math.random() - 0.5) *
    (meters / (111_000 * Math.cos((point.lat * Math.PI) / 180)));
  return {
    lat: point.lat + deltaLat,
    lng: point.lng + deltaLng,
    address: point.address,
  };
}

export const mapsService = { geocode, jitter };

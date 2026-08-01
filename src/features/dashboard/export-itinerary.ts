import type { Itinerary } from "@/types/itinerary";

function slugify(destination: string) {
  return destination
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function downloadBlob(content: string, mimeType: string, filename: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function exportItineraryAsJson(itinerary: Itinerary) {
  downloadBlob(
    JSON.stringify(itinerary, null, 2),
    "application/json",
    `${slugify(itinerary.destination)}-itinerary.json`,
  );
}

export function exportItineraryAsText(itinerary: Itinerary) {
  const lines: string[] = [
    `${itinerary.destination} — ${itinerary.startDate} to ${itinerary.endDate}`,
    `${itinerary.travelers} traveler(s) · Estimated total: $${itinerary.budget.total.toLocaleString()}`,
    "",
    `Hotel: ${itinerary.hotel.name} (${itinerary.hotel.area}) — $${itinerary.hotel.pricePerNightUsd}/night`,
    "",
  ];
  for (const day of itinerary.days) {
    lines.push(`Day ${day.dayNumber} — ${day.date}`);
    for (const activity of day.activities) {
      lines.push(
        `  ${activity.startTime}  ${activity.title} ($${activity.costUsd})`,
      );
    }
    lines.push("");
  }
  lines.push("Packing list:");
  itinerary.packingList.forEach((item) => lines.push(`  - ${item}`));

  downloadBlob(
    lines.join("\n"),
    "text/plain",
    `${slugify(itinerary.destination)}-itinerary.txt`,
  );
}

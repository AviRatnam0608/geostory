import type { GeoStoryEvent } from "../types";

export async function loadEvents(): Promise<GeoStoryEvent[]> {
  const response = await fetch("/data/jan6/events.json");
  if (!response.ok) {
    throw new Error(`Failed to load events: ${response.statusText}`);
  }
  return response.json();
}

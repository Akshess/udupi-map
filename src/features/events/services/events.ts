import { UdupiEvent } from "@/features/events/types/event";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://udupi-map-backend.onrender.com";

export async function getEvents(): Promise<UdupiEvent[]> {
  const response = await fetch(`${API_URL}/events/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}

export async function getEventById(
  id: number
): Promise<UdupiEvent> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Event not found");
  }

  return response.json();
}
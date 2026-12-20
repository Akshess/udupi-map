
import type {
  EventCreate,
  EventUpdate,
  UdupiEvent,
} from "@/features/events/types/event";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://udupi-map-backend.onrender.com"
).replace(/\/+$/, "");

// Common API request handler
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);

    const message = body?.detail
      ? typeof body.detail === "string"
        ? body.detail
        : JSON.stringify(body.detail)
      : `API request failed (${response.status})`;

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

// Get all events
export async function getEvents(): Promise<UdupiEvent[]> {
  return apiRequest<UdupiEvent[]>("/events/", {
    cache: "no-store",
  });
}

// Get event by ID
export async function getEventById(
  id: number
): Promise<UdupiEvent> {
  return apiRequest<UdupiEvent>(`/events/${id}`, {
    cache: "no-store",
  });
}

// Create event
export async function createEvent(
  payload: EventCreate,
  accessToken: string
): Promise<UdupiEvent> {
  return apiRequest<UdupiEvent>("/events/", {
    method: "POST",
    body: JSON.stringify(payload),
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

// Update event
export async function updateEvent(
  id: number,
  payload: EventUpdate
): Promise<UdupiEvent> {
  return apiRequest<UdupiEvent>(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

// Delete event
export async function deleteEvent(id: number): Promise<void> {
  return apiRequest<void>(`/events/${id}`, {
    method: "DELETE",
  });
}

// Get events by Image
export async function getEventsByImage(imageId: number): Promise<UdupiEvent[]> {
  return apiRequest<UdupiEvent[]>(`/events/image/${imageId}`, {
    cache: "no-store",
  });
}

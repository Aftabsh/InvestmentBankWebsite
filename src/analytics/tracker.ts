import { v4 as uuidv4 } from "uuid";
import type { AnalyticsEvent } from "../types/analytics";
import type { EventType } from "../types/analytics";

const STORAGE_KEY = "sg_analytics_events_v1";
const SESSION_KEY = "sg_session_id";

function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = uuidv4();
    localStorage.setItem(SESSION_KEY, id);
    track("session_start", "AppStart", {});
  }
  return id;
}

export function track(type: EventType, page: string, payload: Record<string, any> = {}) {
  const sessionId = getSessionId();
  const event: AnalyticsEvent = {
    eventId: uuidv4(),
    sessionId,
    type,
    page,
    timestamp: new Date().toISOString(),
    payload,
  };
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  existing.push(event);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  sendEventsToBackend();// backend endpoint call 
}

export function getEvents(): AnalyticsEvent[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function clearEvents() {
  localStorage.removeItem(STORAGE_KEY);
}

export async function sendEventsToBackend() {
  const events = getEvents();
  if (events.length === 0) return;

  try {
    const response = await fetch("https://your-backend-endpoint.com/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(events),
    });
    console.log("Events sent to backend:", events);
    if (response.ok) {
      clearEvents();
    } else {
      console.error("Failed to send events to backend:", response.statusText);
    }
  } catch (error) {
    console.error("Error sending events to backend:", error);
  }
}

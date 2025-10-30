export type EventType =
  | "session_start"
  | "page_view"
  | "page_exit"
  | "click"
  | "scroll"
  | "form_interaction"
  | "form_submit"
  | "form_abandon";

export interface AnalyticsEvent {
  eventId: string;
  sessionId: string;
  type: EventType;
  page: string;
  timestamp: string;
  payload?: Record<string, any>;
}

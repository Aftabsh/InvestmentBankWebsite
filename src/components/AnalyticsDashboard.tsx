import React from "react";
import { getEvents, clearEvents } from "../analytics/tracker";
import type { AnalyticsEvent } from "../types/analytics";

const AnalyticsDashboard: React.FC = () => {
  const [events, setEvents] = React.useState<AnalyticsEvent[]>([]);

  React.useEffect(() => setEvents(getEvents()), []);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Analytics Dashboard</h2>
      <button onClick={() => { clearEvents(); setEvents([]); }}>Clear Events</button>
      <pre style={{ background: "#f4f4f4", padding: "1rem", marginTop: "1rem" }}>
        {JSON.stringify(events, null, 2)}
      </pre>
    </div>
  );
};

export default AnalyticsDashboard;

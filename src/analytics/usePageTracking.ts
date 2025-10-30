import { useEffect } from "react";
import { track } from "./tracker";

export const usePageTracking = (pageName: string) => {
  useEffect(() => {
    const start = performance.now();
    track("page_view", pageName);

    return () => {
      const duration = Math.round(performance.now() - start);
      track("page_exit", pageName, { timeSpentMs: duration });
    };
  }, [pageName]);
};

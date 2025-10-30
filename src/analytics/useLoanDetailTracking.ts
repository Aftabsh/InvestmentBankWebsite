import { useEffect } from "react";
import { track } from "./tracker";

export const useLoanDetailTracking = (loanId: string) => {
  useEffect(() => {
    const start = performance.now();
    track("page_view", loanId);

    return () => {
      const duration = Math.round(performance.now() - start);
      track("page_exit", loanId, { timeSpentMs: duration });
    };
  }, [loanId]);
};

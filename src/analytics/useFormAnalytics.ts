import { useEffect, useRef } from "react";
import { track } from "./tracker";

export const useFormAnalytics = (pageName: string) => {
  const lastField = useRef<string | null>(null);
  const submitted = useRef(false);

  useEffect(() => {
    const handleFocus = (e: Event) => {
      const target = e.target as HTMLInputElement;
      lastField.current = target.name;
      track("form_interaction", pageName, { field: target.name });
    };

    const handleSubmit = () => {
      submitted.current = true;
      track("form_submit", pageName);
    };

    document.addEventListener("focusin", handleFocus);
    document.addEventListener("submit", handleSubmit);

    const beforeUnload = () => {
      if (!submitted.current && lastField.current)
        track("form_abandon", pageName, { lastField: lastField.current });
    };

    window.addEventListener("beforeunload", beforeUnload);

    return () => {
      document.removeEventListener("focusin", handleFocus);
      document.removeEventListener("submit", handleSubmit);
      window.removeEventListener("beforeunload", beforeUnload);
    };
  }, [pageName]);
};

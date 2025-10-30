import { useEffect } from "react";
import { track } from "./tracker";

export const useScrollDepth = (pageName: string) => {
  useEffect(() => {
    const handler = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (window.scrollY / docHeight) * 100;
      const depth = [25, 50, 75, 100].find((d) => scrolled >= d);
      if (depth) track("scroll", pageName, { depth });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [pageName]);
};

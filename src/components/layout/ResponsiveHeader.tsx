"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ResponsiveHeader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    const updateLogo = () => {
      // Separate thresholds keep the header stable as its height changes.
      if (window.scrollY >= 120) header.setAttribute("data-compact", "");
      else if (window.scrollY <= 12) header.removeAttribute("data-compact");
    };

    updateLogo();
    window.addEventListener("scroll", updateLogo, { passive: true });
    return () => window.removeEventListener("scroll", updateLogo);
  }, []);

  return <header ref={ref} className="sticky top-0 z-50">{children}</header>;
}

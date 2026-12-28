"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 480);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-accent-border)] bg-[var(--color-bg-elevated)]/95 text-[var(--color-accent-text)] shadow-[var(--shadow-overlay)] backdrop-blur motion-stage hover:border-[var(--color-accent-solid)] hover:bg-[var(--color-accent-subtle)]"
    >
      <ArrowUp className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

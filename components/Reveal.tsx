"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds .in to .reveal elements as they enter the viewport (once).
// Re-runs on every route change (layout persists across client navigation,
// so a mount-only effect left Portfolio/Resume content invisible).
// Fallback timer guarantees content is never stuck at opacity 0.
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal:not(.in)"));
    if (!els.length) return;
    const show = (e: Element) => e.classList.add("in");
    if (!("IntersectionObserver" in window)) {
      els.forEach(show);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            show(en.target);
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 10% 0px" }
    );
    els.forEach((e) => io.observe(e));
    const fallback = window.setTimeout(() => els.forEach(show), 1600);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);
  return null;
}

"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  }

  return (
    <button
      type="button"
      className="copy-email"
      onClick={copyEmail}
      aria-label={state === "copied" ? "Copied email address" : state === "failed" ? "Copy failed, try again" : `Copy email ${email}` }
    >
      <svg viewBox="0 0 48 48" aria-hidden="true">
        {state === "copied" ? (
          <path d="m10 25 9 9L38 14" />
        ) : (
          <>
            <rect x="15" y="15" width="24" height="26" rx="2" />
            <path d="M33 15v-3a3 3 0 0 0-3-3H12a3 3 0 0 0-3 3v21a3 3 0 0 0 3 3h3" />
          </>
        )}
      </svg>
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Copy failed" : "Copy email"}
      </span>
    </button>
  );
}

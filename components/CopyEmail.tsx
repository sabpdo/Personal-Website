"use client";
import { useState } from "react";
export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className="btn btn-line btn-small copy-email" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
    }} aria-live="polite">{copied ? "Copied" : "Copy email"}</button>
  );
}

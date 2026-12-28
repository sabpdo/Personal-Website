// Hand-drawn-feel SVG line motifs. Stroke trace-draws on load via CSS.
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`draw sprig ${className}`} viewBox="0 0 120 220" aria-hidden="true">
      <path className="stem" d="M60 214 C58 160 62 100 60 14" />
      <path d="M60 176 C38 176 24 160 22 136 C44 138 58 152 60 176" />
      <path d="M60 146 C82 146 96 130 98 106 C76 108 62 122 60 146" />
      <path d="M60 112 C40 112 28 98 26 78 C46 80 58 92 60 112" />
      <path d="M60 84 C78 84 90 71 92 53 C74 55 62 66 60 84" />
      <path d="M60 52 C46 52 38 42 37 28 C51 30 59 39 60 52" />
      <path d="M60 34 C60 22 66 14 76 10 C76 22 70 30 60 34" />
    </svg>
  );
}

export function Hills({ className = "" }: { className?: string }) {
  return (
    <svg className={`draw hills ${className}`} viewBox="0 0 640 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 96 C90 60 150 88 230 62 C310 36 370 78 450 56 C530 34 590 66 640 48" />
      <path className="wood-line" d="M0 110 C110 84 200 104 300 84 C400 64 500 96 640 76" />
      <path d="M532 44 a17 15 0 0 1 34 0" />
      <path d="M120 62 l10 -22 l10 22 M130 40 v26" />
      <path d="M470 58 l9 -19 l9 19 M479 39 v23" />
    </svg>
  );
}

const motifs: Record<string, React.ReactNode> = {
  whisk: (
    <>
      <path d="M24 4 v10" />
      <path d="M24 14 C14 20 12 32 24 44 C36 32 34 20 24 14" />
      <path d="M24 14 C19 22 19 34 24 44 C29 34 29 22 24 14" />
      <path d="M24 14 V44" />
    </>
  ),
  camera: (
    <>
      <rect x="6" y="14" width="36" height="26" rx="3" />
      <path d="M17 14 l4 -6 h6 l4 6" />
      <circle cx="24" cy="27" r="7" />
      <circle cx="37" cy="19" r="1.4" />
    </>
  ),
  sliders: (
    <>
      <path d="M8 14 h32 M8 24 h32 M8 34 h32" />
      <circle cx="18" cy="14" r="3.4" />
      <circle cx="31" cy="24" r="3.4" />
      <circle cx="14" cy="34" r="3.4" />
    </>
  ),
  ledger: (
    <>
      <rect x="10" y="6" width="28" height="36" rx="2" />
      <path d="M17 6 v36 M22 15 h10 M22 23 h10 M22 31 h7" />
    </>
  ),
  leaf: (
    <>
      <path d="M38 8 C20 10 10 20 10 38 C28 38 38 28 38 8" />
      <path d="M10 38 C18 28 28 18 38 8" />
    </>
  ),
  book: (
    <>
      <path d="M12 8 h22 a4 4 0 0 1 4 4 v28 H16 a4 4 0 0 1 -4 -4 Z" />
      <path d="M12 36 a4 4 0 0 1 4 -4 h22" />
      <path d="M19 17 h12" />
    </>
  ),
  glasses: (
    <>
      <circle cx="15" cy="27" r="8" />
      <circle cx="34" cy="27" r="8" />
      <path d="M23 25 c1 -2 5 -2 6 0 M7 25 L4 16 M42 25 l3 -9" />
    </>
  ),
  shield: (
    <>
      <path d="M24 5 l14 5 v12 c0 10 -6 16 -14 20 C16 38 10 32 10 22 V10 Z" />
      <path d="M17 24 l5 5 l9 -10" />
    </>
  ),
  invoice: (
    <>
      <path d="M12 5 h24 v38 l-4 -3 l-4 3 l-4 -3 l-4 3 l-4 -3 l-4 3 Z" />
      <path d="M18 15 h12 M18 22 h12 M18 29 h8" />
    </>
  ),
  frame: (
    <>
      <rect x="7" y="9" width="34" height="30" rx="2" />
      <circle cx="17" cy="18" r="3" />
      <path d="M7 34 l11 -9 l8 6 l6 -4 l9 7" />
    </>
  ),
};

export function Motif({ name }: { name: string }) {
  return (
    <svg className="draw motif" viewBox="0 0 48 48" aria-hidden="true">
      {motifs[name] ?? motifs.leaf}
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M1 6 h16 M12 1 l5 5 l-5 5" />
    </svg>
  );
}

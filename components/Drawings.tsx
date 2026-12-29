// Restrained geometric line motifs for project tiles, plus the site arrow.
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
      <rect x="6" y="14" width="36" height="26" />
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
      <rect x="7" y="9" width="34" height="30" />
      <circle cx="17" cy="18" r="3" />
      <path d="M7 34 l11 -9 l8 6 l6 -4 l9 7" />
    </>
  ),
  code: (
    <>
      <path d="M16 13 L7 24 l9 11" />
      <path d="M32 13 l9 11 l-9 11" />
      <path d="M27 9 l-6 30" />
    </>
  ),
};

// Typographic code tile for the Decaf compiler — a generic sample snippet,
// labeled as such, in place of an icon.
export function CodeSample({ className = "" }: { className?: string }) {
  return (
    <span className={`code-sample ${className}`}>
      <span className="code-sample-head">
        <span>sample.decaf</span>
        <span>Sample</span>
      </span>
      <code>
        <span><i>void</i> main() {"{"}</span>
        <span>{"  "}<i>int</i> total = 0;</span>
        <span>{"  "}<i>for</i> (i = 0; i &lt; 10; i++) {"{"}</span>
        <span>{"    "}total += i;</span>
        <span>{"  }"}</span>
        <span>{"  "}print(total);</span>
        <span>{"}"}</span>
      </code>
    </span>
  );
}

export function Motif({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`motif ${className}`} viewBox="0 0 48 48" aria-hidden="true">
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

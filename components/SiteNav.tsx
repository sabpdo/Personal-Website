"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandMark from "@/components/BrandMark";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "https://sabrina-photography.vercel.app", label: "Photos", external: true },
  { href: "/", label: "3D room" },
  { href: "/home#contact", label: "Contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  // Navigating (or resizing past the phone breakpoint) closes the menu
  // so the sticky bar is always one row tall again.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    const mq = window.matchMedia("(min-width: 641px)");
    const onWide = () => { if (mq.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open ]);
  const isActive = (href: string) =>
    href === "/projects" ? pathname.startsWith("/projects") :
    href === "/resume" ? pathname === "/resume" :
    href === "/" ? pathname === "/" || pathname === "/room" : false;
  return (
    <header className="site-nav-shell">
      <div className="site-nav wrap">
        <Link href="/home" className="site-nav-name" aria-label="Sabrina Do, home"
          style={{ gap: 10 }}
          aria-current={pathname === "/home" ? "page" : undefined}>
          <BrandMark size={34} />
          <span>Sabrina Do</span>
        </Link>
        <button ref={menuButtonRef} type="button" className="site-nav-menu-button"
          aria-expanded={open} aria-controls="site-nav-links"
          onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav-links" aria-label="Site" className={open ? "is-open" : undefined}>
          {LINKS.map((l) => l.external ? (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>{l.label}<span className="sr-only"> (opens in new tab)</span></a>
          ) : (
            <Link key={l.label} href={l.href} className={isActive(l.href) ? "is-active" : undefined}
              aria-current={isActive(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
      </div>
      {/* No JS: the Menu button cannot open anything, so show the links
          outright instead of hiding them behind it. */}
      <noscript>
        <style>{`@media (max-width: 640px){.site-nav-menu-button{display:none}.site-nav nav{display:flex;position:static;flex-wrap:wrap}}`}</style>
      </noscript>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
        <BrandMark size={26} />
        <span>Sabrina Do</span>
      </span>
      <span className="site-footer-links">
        <a href="mailto:sabpdo@gmail.com">sabpdo@gmail.com</a>
        <a href="https://github.com/sabpdo" target="_blank" rel="noreferrer">GitHub<span className="sr-only"> (opens in new tab)</span></a>
        <a href="https://www.linkedin.com/in/sabrina-phuonglan-do" target="_blank" rel="noreferrer">LinkedIn<span className="sr-only"> (opens in new tab)</span></a>
        <a href="#top">Back to top</a>
      </span>
    </footer>
  );
}

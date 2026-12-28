"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/content";

const links = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/photos", label: "Photos" },
  { href: "/resume", label: "Resume" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="site-head">
      <Link href="/" className="brand" aria-label="Sabrina Do — home">
        <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 28 V10" />
          <path d="M16 16 C10 16 6 12 6 6 C12 6 16 10 16 16" />
          <path d="M16 13 C16 8 19 4 25 4 C25 10 21 13 16 13" />
        </svg>
        <span>Sabrina Do</span>
      </Link>
      <nav aria-label="Primary">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={path === l.href ? "nav-link active" : "nav-link"}
            aria-current={path === l.href ? "page" : undefined}
          >
            {l.label}
          </Link>
        ))}
        <a className="nav-script" href="https://sabrina-photography.vercel.app" target="_blank" rel="noreferrer" title="Photography — the not-work">
          not work
        </a>
      </nav>
    </header>
  );
}

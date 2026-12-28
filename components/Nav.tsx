"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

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
        Sabrina Do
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
      </nav>
    </header>
  );
}

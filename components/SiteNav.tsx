"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "https://sabrina-photography.vercel.app", label: "Photos", external: true },
  { href: "/", label: "3D room" },
  { href: "/home#contact", label: "Contact" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/projects" ? pathname.startsWith("/projects") :
    href === "/resume" ? pathname === "/resume" : false;
  return (
    <header className="site-nav-shell">
      <div className="site-nav wrap">
        <Link href="/home" className="site-nav-name" aria-label="Sabrina Do, home">Sabrina Do</Link>
        <nav aria-label="Site">
          {LINKS.map((l) => l.external ? (
            <a key={l.label} href={l.href}>{l.label}</a>
          ) : (
            <Link key={l.label} href={l.href} className={isActive(l.href) ? "is-active" : undefined} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span>Sabrina Do</span>
      <span className="site-footer-links">
        <a href="mailto:sabpdo@gmail.com">sabpdo@gmail.com</a>
        <a href="https://github.com/sabpdo" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/sabrina-phuonglan-do" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="#top">Back to top</a>
      </span>
    </footer>
  );
}

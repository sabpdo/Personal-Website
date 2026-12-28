import Link from "next/link";

export default function SiteNav() {
  return (
    <header className="site-nav wrap">
      <Link href="/" className="site-nav-name">Sabrina Do</Link>
      <nav aria-label="Site">
        <Link href="/projects">Projects</Link>
        <Link href="/resume">Resume</Link>
        <a href="https://sabrina-photography.vercel.app">Photos</a>
        <Link href="/room">3D room</Link>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <span>Sabrina Do</span>
      <span>
        <a href="mailto:sabpdo@gmail.com">sabpdo@gmail.com</a>
        {" · "}
        <a href="https://github.com/sabpdo" target="_blank" rel="noreferrer">GitHub</a>
        {" · "}
        <a href="https://www.linkedin.com/in/sabrina-phuonglan-do" target="_blank" rel="noreferrer">LinkedIn</a>
      </span>
    </footer>
  );
}

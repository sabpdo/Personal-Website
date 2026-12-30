import Link from "next/link";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <div className="wrap page">
        <h1>Page not found</h1>
        <p className="page-sub">
          <Link href="/home" className="inline-link">Home</Link>
          {" · "}
          <Link href="/projects" className="inline-link">Projects</Link>
          {" · "}
          <Link href="/resume" className="inline-link">Resume</Link>
        </p>
      </div>
      <SiteFooter />
    </>
  );
}

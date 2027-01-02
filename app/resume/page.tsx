import type { Metadata } from "next";
import ResumeContent from "@/components/ResumeContent";
import SiteNav, { SiteFooter } from "@/components/SiteNav";

export const metadata: Metadata = {
  alternates: { canonical: "/resume" },
  title: "Resume — Sabrina Do",
  description: "Resume of Sabrina Do, software engineer at Meta, MIT computer science 2026.",
};

export default function Resume() {
  return (
    <>
      <SiteNav />
      <div className="wrap page resume-page">
        <ResumeContent />
      </div>
      <SiteFooter />
    </>
  );
}

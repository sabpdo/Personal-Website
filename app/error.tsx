"use client";
import HomeContent from "@/components/HomeContent";

// Never a bare error page: any unexpected failure shows the regular site.
export default function ErrorPage() {
  return <HomeContent />;
}

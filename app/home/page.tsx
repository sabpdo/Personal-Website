import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  alternates: { canonical: "https://sabrina-do.vercel.app/home" },
  title: "Sabrina Do",
  description:
    "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
};

export default function RegularHome() {
  return <HomeContent />;
}

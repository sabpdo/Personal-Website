import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "Sabrina Do personal website",
  description: "Sabrina Do, software engineer at Meta in New York. Projects, experience, photos and contact.",
};

export default function RegularHome() {
  return <HomeContent />;
}

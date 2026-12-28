import type { Metadata } from "next";
import PortfolioRoom from "@/components/PortfolioRoom";

export const metadata: Metadata = {
  title: "Portfolio — Sabrina Do",
  description: "Projects by Sabrina Do: Baking Hub, Photography, Lightroom, and earlier work.",
};

export default function Portfolio() {
  return <PortfolioRoom />;
}

import type { Metadata } from "next";
import PortfolioRoom from "@/components/PortfolioRoom";

export const metadata: Metadata = {
  title: "3D Room — Sabrina Do",
  description: "Sabrina Do's portfolio as a 3D darkroom. The regular site is at /home.",
};

export default function Room() {
  return <PortfolioRoom />;
}

import type { Metadata } from "next";
import PortfolioRoom from "@/components/PortfolioRoom";

export const metadata: Metadata = {
  title: "Sabrina Do personal website",
  description: "Sabrina Do, software engineer at Meta in New York. Her portfolio as a 3D darkroom, with projects, resume and photos.",
};

export default function Home() {
  return <PortfolioRoom />;
}

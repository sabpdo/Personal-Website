import type { Metadata } from "next";
import { Caveat, Fraunces, Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { profile } from "@/lib/content";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });
const script = Caveat({ subsets: ["latin"], variable: "--font-script", weight: ["600"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sabrina-do.vercel.app"),
  icons: { icon: "/favicon.svg" },
  title: "Sabrina Do — Personal Website",
  description:
    "Sabrina Do's personal website: portfolio, photos, and resume. Based in New York, MIT computer science graduate.",
  openGraph: {
    title: "Sabrina Do — Personal Website",
    description: "Sabrina Do's personal website: portfolio, photos, and resume.",
    siteName: "Sabrina Do",
    type: "website",
    images: [
      "https://static.wixstatic.com/media/5add34_83399790f6c84879a36eddf142c579d6~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_83399790f6c84879a36eddf142c579d6~mv2.jpg",
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${script.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <footer className="site-foot">
          <span>Sabrina Do · New York City <span className="script-note foot-script">thanks for stopping by</span></span>
          <span className="foot-links">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </span>
        </footer>
        <Reveal />
      </body>
    </html>
  );
}

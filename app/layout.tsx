import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Reveal from "@/components/Reveal";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });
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
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <main>{children}</main>
        <Reveal />
      </body>
    </html>
  );
}

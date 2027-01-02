import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://sabrina-do.vercel.app"),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  title: "Sabrina Do",
  description:
    "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
  openGraph: {
    title: "Sabrina Do",
    description:
      "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
    url: "https://sabrina-do.vercel.app",
    siteName: "Sabrina Do",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Sabrina Do" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabrina Do",
    description:
      "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main"><span id="top" />{children}</main>
        <Analytics />
      </body>
    </html>
  );
}

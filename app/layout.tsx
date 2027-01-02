import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", weight: ["400", "500"], display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://sabrina-do.vercel.app"),
  alternates: { canonical: "/home" },
  applicationName: "Sabrina Do",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Sabrina Do", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png?v=3", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },
  title: "Sabrina Do",
  description:
    "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
  openGraph: {
    title: "Sabrina Do",
    description:
      "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
    url: "https://sabrina-do.vercel.app/home",
    siteName: "Sabrina Do",
    type: "website",
    images: [{ url: "/opengraph-image?v=3", width: 1200, height: 630, alt: "Sabrina Do, software engineer at Instagram (Meta) in New York" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sabrina Do",
    description:
      "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
    images: ["/opengraph-image?v=3"],
  },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#14261a" }, { media: "(prefers-color-scheme: light)", color: "#1d3a26" }],
  colorScheme: "light dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sabrina Do",
  url: "https://sabrina-do.vercel.app",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Instagram (Meta)" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Massachusetts Institute of Technology" },
  homeLocation: { "@type": "City", name: "New York" },
  email: "mailto:sabpdo@gmail.com",
  sameAs: ["https://github.com/sabpdo", "https://www.linkedin.com/in/sabrina-phuonglan-do"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <main id="main" tabIndex={-1}><span id="top" />{children}</main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}

import type { NextConfig } from "next";
const imageCache = "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800";
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://sabrina-photography.vercel.app",
  "font-src 'self' data:",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com https://sabrina-photography.vercel.app",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://docs.google.com https://drive.google.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
const security = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "X-Content-Type-Options", value: "nosniff" },
];
const c: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: security },
      { source: "/projects/:path(.*\\.svg)", headers: [{ key: "Cache-Control", value: imageCache }] },
      { source: "/headshot.svg", headers: [{ key: "Cache-Control", value: imageCache }] },
      { source: "/favicon.svg", headers: [{ key: "Cache-Control", value: imageCache }] },
    ];
  },
};
export default c;

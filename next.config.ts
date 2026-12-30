import type { NextConfig } from "next";
// Public screenshots/headshot are unhashed files that change rarely;
// without this they revalidate (max-age=0) on every visit/hover, so
// repeat views pay a round-trip per image. A day of freshness plus a
// week of stale-while-revalidate keeps repeat loads instant while an
// updated screenshot still propagates within a day.
const imageCache = "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800";
const c: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/projects/:path*", headers: [{ key: "Cache-Control", value: imageCache }] },
      { source: "/headshot.svg", headers: [{ key: "Cache-Control", value: imageCache }] },
      { source: "/favicon.svg", headers: [{ key: "Cache-Control", value: imageCache }] },
    ];
  },
};
export default c;

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Defense-in-depth headers. Stripe Checkout is a full-page redirect (no
// Stripe.js/iframe embedded here), so the only third-party surface that
// needs allowing is the Calendly widget on the post-payment success page.
// 'unsafe-eval' is only added outside production — React dev mode uses eval()
// for its debugging features (stack-trace reconstruction, HMR); it never
// does in a production build, so prod stays without it.
const isDev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://assets.calendly.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.fal.media",
  "font-src 'self' data:",
  "connect-src 'self' https://calendly.com https://*.calendly.com",
  "frame-src https://calendly.com https://*.calendly.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // "Notre histoire" was removed (2026-12-26): send old links (search results,
  // shared URLs) to the homepage instead of a 404. Temporary (307) on purpose,
  // so browsers don't cache it forever if the page ever comes back.
  async redirects() {
    return [
      // Italian was removed (2026-12-28): old /it URLs go to the French page.
      { source: "/it", destination: "/", permanent: false },
      { source: "/it/:path*", destination: "/:path*", permanent: false },
      { source: "/notre-histoire", destination: "/", permanent: false },
      { source: "/en/notre-histoire", destination: "/en", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);

import type { NextConfig } from "next";

const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  ? "https://plausible.io"
  : "";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${plausible ? " https://plausible.io" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${plausible ? " https://plausible.io" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/therapy/what-to-expect", destination: "/faq", permanent: true },
      {
        source: "/who-i-work-with/couples-and-families",
        destination: "/who-i-work-with/couples",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;

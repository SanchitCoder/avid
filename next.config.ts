import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Stops `next dev` writing agent-instruction files into the repository.
  agentRules: false,
  // The content editor moves from localhost to 127.0.0.1 when signing in with GitHub.
  allowedDevOrigins: ["127.0.0.1"],
  // Pages and server actions read content/ from disk, so ship it with them.
  outputFileTracingIncludes: { "/*": ["./content/**/*"] },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);

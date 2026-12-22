const isPreview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

/** Old Perth-specific article URLs, now permanently redirected to their national equivalents. */
const movedArticles = [
  ["negotiation-only-buyers-agent-perth", "negotiation-only-buyers-agent"],
  ["how-much-does-a-buyers-agent-cost-in-perth", "how-much-does-a-buyers-agent-cost-in-australia"],
  ["how-to-compare-buyers-agents-in-perth", "how-to-compare-buyers-agents-in-australia"],
  ["buying-perth-investment-property-interstate-or-overseas", "buying-investment-property-interstate-or-overseas"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return movedArticles.map(([from, to]) => ({
      source: `/property-intelligence/${from}`,
      destination: `/property-intelligence/${to}`,
      permanent: true,
    }));
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    // Belt and braces for non-production deployments: also send a noindex header.
    if (isPreview) security.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers: security }];
  },
};

export default nextConfig;

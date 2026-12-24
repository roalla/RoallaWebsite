const path = require("path");
const withNextIntl = require("next-intl/plugin")("./src/i18n/request.ts");
// CSP is set per-request in middleware via src/lib/security-headers.ts (nonce + strict-dynamic).

const OUTCOME_GROUP_REDIRECTS = {
  "growth-visibility": "attract-more-customers",
  "experience-products": "improve-how-work-gets-done",
  "automation-ai": "improve-how-work-gets-done",
  "security-compliance": "protect-your-data",
  execution: "choose-technology-with-confidence",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Next 14's built-in lint cannot drive ESLint 9; `npm run lint` runs ESLint directly.
  eslint: { ignoreDuringBuilds: true },
  // Terser instead of SWC: SWC cannot parse the minified ONNX Runtime bundle used by
  // the on-device voice fallback. Terser handles it, and the rest of the site is unaffected.
  swcMinify: false,
  // Pins client assets / Server Action IDs to one deploy. Reduces
  // "Failed to find Server Action" when a tab outlives a rolling cutover.
  // Set NEXT_DEPLOYMENT_ID (or GIT_SHA) at image build time.
  ...(process.env.NEXT_DEPLOYMENT_ID || process.env.GIT_SHA
    ? { deploymentId: process.env.NEXT_DEPLOYMENT_ID || process.env.GIT_SHA }
    : {}),
  async redirects() {
    const ssoHome = "https://sso.roalla.com/home.html";
    const legacyAppRedirects = [
      // Operator home is SSO Home (not www /hub)
      { source: "/hub", destination: ssoHome, permanent: false },
      { source: "/hub/tools", destination: ssoHome, permanent: false },
      { source: "/hub/login", destination: ssoHome, permanent: false },
      {
        source: "/:locale(en|fr)/hub",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/hub/tools",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/hub/login",
        destination: ssoHome,
        permanent: false,
      },
      // Legacy auth / admin shells → SSO Home
      { source: "/login", destination: ssoHome, permanent: false },
      {
        source: "/login/:path*",
        destination: ssoHome,
        permanent: false,
      },
      { source: "/dashboard", destination: ssoHome, permanent: false },
      { source: "/profile", destination: ssoHome, permanent: false },
      { source: "/admin", destination: ssoHome, permanent: false },
      { source: "/admin/:path*", destination: ssoHome, permanent: false },
      {
        source: "/:locale(en|fr)/login/:path*",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/login",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/dashboard",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/profile",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/admin/:path*",
        destination: ssoHome,
        permanent: false,
      },
      {
        source: "/:locale(en|fr)/admin",
        destination: ssoHome,
        permanent: false,
      },
      // Internal playbook moved behind auth
      {
        source: "/:locale(en|fr)/private/digital-events-playbook",
        destination: "/:locale/hub/playbooks/digital-events",
        permanent: false,
      },
      {
        source: "/private/digital-events-playbook",
        destination: "/en/hub/playbooks/digital-events",
        permanent: false,
      },
      // Resource hub (legacy client-facing)
      {
        source: "/resources/request/:path*",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/resources/request",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/resources/portal",
        destination: "/en/services/business-advisory",
        permanent: true,
      },
      {
        source: "/resources",
        destination: "/en/services/business-advisory",
        permanent: true,
      },
      {
        source: "/resources/:path*",
        destination: "/en/services/business-advisory",
        permanent: true,
      },
      // Trust centre
      { source: "/trust/:path*", destination: "/en/contact", permanent: true },
      { source: "/trust", destination: "/en/contact", permanent: true },
      // Org share links
      { source: "/p/:slug", destination: "/en", permanent: true },
      {
        source: "/:locale(en|fr)/resources/request/:path*",
        destination: "/:locale/contact",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/resources/request",
        destination: "/:locale/contact",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/resources/portal",
        destination: "/:locale/services/business-advisory",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/resources/:path*",
        destination: "/:locale/services/business-advisory",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/resources",
        destination: "/:locale/services/business-advisory",
        permanent: true,
      },
      // Legacy inquiry slug
      {
        source: "/schedule",
        destination: "/en/contact",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/schedule",
        destination: "/:locale/contact",
        permanent: true,
      },
      // Programs URL migration
      {
        source: "/services",
        destination: "/en/services/business-advisory",
        permanent: true,
      },
      {
        source: "/services/workshops",
        destination: "/en/programs/workshops",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services",
        destination: "/:locale/services/business-advisory",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/workshops",
        destination: "/:locale/programs/workshops",
        permanent: true,
      },
      // Digital Enablement service architecture aliases
      {
        source: "/services/apps",
        destination: "/en/services/digital-products",
        permanent: true,
      },
      {
        source: "/services/custom-applications",
        destination: "/en/services/digital-products",
        permanent: true,
      },
      {
        source: "/services/integrations",
        destination: "/en/services/automation",
        permanent: true,
      },
      {
        source: "/services/seo",
        destination: "/en/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/services/support",
        destination: "/en/services/managed-optimization",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/apps",
        destination: "/:locale/services/digital-products",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/custom-applications",
        destination: "/:locale/services/digital-products",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/integrations",
        destination: "/:locale/services/automation",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/seo",
        destination: "/:locale/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/support",
        destination: "/:locale/services/managed-optimization",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/trust/:path*",
        destination: "/:locale/contact",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/trust",
        destination: "/:locale/contact",
        permanent: true,
      },
    ];

    return [
      ...legacyAppRedirects,
      {
        source: "/digital-creations",
        destination: "/en/services/portfolio",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/digital-creations",
        destination: "/:locale/services/portfolio",
        permanent: true,
      },
      // Retired product: Business Cocoon case study
      {
        source: "/services/portfolio/business-cocoon",
        destination: "/en/services/portfolio",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/portfolio/business-cocoon",
        destination: "/:locale/services/portfolio",
        permanent: true,
      },
      {
        source: "/tools/website-visibility-snapshot",
        destination: "/en/tools/digital-presence-snapshot",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/tools/website-visibility-snapshot",
        destination: "/:locale/tools/digital-presence-snapshot",
        permanent: true,
      },
      {
        source: "/founding-client",
        destination: "/en/website-package",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/founding-client",
        destination: "/:locale/website-package",
        permanent: true,
      },
      // Canonical service URL migrations
      {
        source: "/programs/technology-advisory",
        destination: "/en/services/technology-advisory",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/programs/technology-advisory",
        destination: "/:locale/services/technology-advisory",
        permanent: true,
      },
      {
        source: "/services/agentic",
        destination: "/en/services/ai-agents",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/agentic",
        destination: "/:locale/services/ai-agents",
        permanent: true,
      },
      {
        source: "/services/digital-visibility-optimization",
        destination: "/en/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/digital-visibility-optimization",
        destination: "/:locale/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/services/event-technology",
        destination: "/en/services/digital-events",
        permanent: true,
      },
      {
        source: "/services/event-technology-enablement",
        destination: "/en/services/digital-events",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/event-technology",
        destination: "/:locale/services/digital-events",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/event-technology-enablement",
        destination: "/:locale/services/digital-events",
        permanent: true,
      },
      {
        source: "/services/search-visibility",
        destination: "/en/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/search-visibility",
        destination: "/:locale/services/search-ai-visibility",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/insights/web-development-outlook-2027",
        destination: "/:locale/insights/web-development-digital-experience-outlook-2027",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/insights/unified-communications-outlook-2027",
        destination: "/:locale/insights/unified-communications-contact-centre-outlook-2027",
        permanent: true,
      },
      {
        source: "/services/communications",
        destination: "/en/services/unified-communications-contact-centres-ai-employees",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/services/communications",
        destination: "/:locale/services/unified-communications-contact-centres-ai-employees",
        permanent: true,
      },
      {
        source: "/programs/business-enablement",
        destination: "/en/services/business-advisory",
        permanent: true,
      },
      {
        source: "/:locale(en|fr)/programs/business-enablement",
        destination: "/:locale/services/business-advisory",
        permanent: true,
      },
      // 2027 redesign: need-group pages replaced by /outcomes/[slug]. Keep in sync with OUTCOME_GROUP_TO_SLUG.
      ...Object.entries(OUTCOME_GROUP_REDIRECTS).flatMap(([groupId, slug]) => [
        {
          source: `/solutions/need/${groupId}`,
          destination: `/en/outcomes/${slug}`,
          permanent: true,
        },
        {
          source: `/:locale(en|fr)/solutions/need/${groupId}`,
          destination: `/:locale/outcomes/${slug}`,
          permanent: true,
        },
      ]),
      {
        source: "/:path*",
        has: [{ type: "host", value: "roalla.com" }],
        destination: "https://www.roalla.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:file(.*\\.webp)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:file(.*\\.(?:jpg|jpeg|gif|avif))",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/fonts/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/roalla-logo-2027.svg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/favicon.svg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
        ],
      },
      {
        source: "/:locale(en|fr)/:path*",
        headers: [
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
        ],
      },
      {
        source: "/:locale(en|fr)/:section(hub|auth|private|delivery)/:path*",
        headers: [
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
    ],
    // Lean mobile ladder so /_next/image does not over-fetch on phones.
    deviceSizes: [480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 31536000,
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        [require.resolve("next/dist/build/polyfills/polyfill-module")]: path.join(
          __dirname,
          "src/lib/empty-module.js",
        ),
        // The on-device voice fallback runs on the CPU (WebAssembly), so it uses the
        // smaller ONNX Runtime build without WebGPU. The WebGPU bundle breaks Next's minifier.
        "onnxruntime-web/webgpu$": "onnxruntime-web/wasm",
      };
    }

    const matchesCss = (test) => {
      if (test instanceof RegExp) return test.test("app.css");
      if (Array.isArray(test)) return test.some(matchesCss);
      return false;
    };
    const skipInlinedCss = (rule) => {
      if (!rule || typeof rule !== "object") return;
      if (matchesCss(rule.test) && rule.resourceQuery == null) {
        rule.resourceQuery = { not: [/inline/] };
      }
      if (Array.isArray(rule.oneOf)) rule.oneOf.forEach(skipInlinedCss);
      if (Array.isArray(rule.rules)) rule.rules.forEach(skipInlinedCss);
    };
    config.module.rules.forEach(skipInlinedCss);
    config.module.rules.unshift({
      test: /globals\.css$/,
      resourceQuery: /inline/,
      use: [path.join(__dirname, "scripts/css-to-string-loader.js")],
    });

    return config;
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // The on-device voice fallback loads this package only in the browser. Keeping
    // it out of the server bundle stops the Node build (which needs native ONNX
    // runtime files) from being compiled during server rendering.
    serverComponentsExternalPackages: ["@huggingface/transformers"],
    instrumentationHook: true,
    outputFileTracingIncludes: {
      "/api/executive-guides/download": ["./private/executive-guides/**/*"],
    },
  },
};

module.exports = withNextIntl(nextConfig);

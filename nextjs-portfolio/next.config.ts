import createMDX from "@next/mdx";
import { withPostHogConfig } from "@posthog/nextjs-config";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // Required by PostHog API trailing-slash endpoints (e.g. /e/).
  skipTrailingSlashRedirect: true,
  images: {
    // AVIF first, WebP fallback; one-year cache so optimized files stay warm.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    // Fewer width variants (no 2048/3840) so each image has fewer cold renders.
    deviceSizes: [360, 640, 750, 828, 1080, 1200, 1920],
  },
  async rewrites() {
    // First-party PostHog proxy for local dev + Netlify fallback.
    // Production on Netlify uses netlify.toml redirects (same /ingest path).
    // Region: us by default; switch `us` -> `eu` if the PostHog project is EU.
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        // One address per page: /work/ -> /work. PostHog needs its own slashes.
        source: "/:path((?!ingest/).+)/",
        destination: "/:path",
        permanent: true,
      },
      {
        source: "/upwork",
        destination: "https://www.upwork.com/freelancers/~01f5b8025abe71abf2",
        permanent: false,
      },
      {
        source: "/freelancer",
        destination: "https://www.freelancer.com/u/khelifisalmen",
        permanent: false,
      },
      {
        source: "/linkedin",
        destination: "https://www.linkedin.com/in/salmen-khelifi/",
        permanent: false,
      },
      {
        source: "/github",
        destination: "https://github.com/salmenkhelifi1",
        permanent: false,
      },
      {
        source: "/x",
        destination: "https://x.com/salmenkhelifi_",
        permanent: false,
      },
      {
        source: "/call",
        destination: "https://cal.com/salmen-khelifi/30min",
        permanent: false,
      },
      {
        source: "/cv",
        destination: "/resume",
        permanent: true,
      },
      {
        source: "/project-adaptifit",
        destination: "/projects/adaptifit",
        permanent: true,
      },
      {
        source: "/project-rentiora",
        destination: "/projects/rentiora",
        permanent: true,
      },
      {
        source: "/project-chaktech",
        destination: "/projects/chaktech",
        permanent: true,
      },
      {
        source: "/project-n8n",
        destination: "/projects/ai-workflow-automation",
        permanent: true,
      },
      {
        source: "/n8n-automation-developer",
        destination: "/ai-automation-developer",
        permanent: true,
      },
      {
        source: "/blog/automate-website-leads-n8n",
        destination: "/ai-automation-developer",
        permanent: true,
      },
      {
        source: "/blog/n8n-vs-zapier-vs-make",
        destination: "/blog/business-processes-to-automate",
        permanent: true,
      },
      {
        source: "/project-mobile",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/project-stitch-collection",
        destination: "/work",
        permanent: true,
      },
      {
        source: "/project-stitch-mobile",
        destination: "/work",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://cal.com https://*.cal.com https://connect.facebook.net https://static.cloudflareinsights.com https://*.posthog.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cal.com https://*.cal.com",
              "img-src 'self' data: blob: https://*.googleusercontent.com https://*.google-analytics.com https://*.cal.com https://cal.com https://www.facebook.com https://*.posthog.com",
              "font-src 'self' https://fonts.gstatic.com https://cal.com https://*.cal.com",
              "connect-src 'self' https://*.cal.com https://cal.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.sentry.io https://www.facebook.com https://cloudflareinsights.com https://*.cloudflareinsights.com https://*.posthog.com https://us.i.posthog.com https://us-assets.i.posthog.com https://eu.i.posthog.com https://eu-assets.i.posthog.com",
              "worker-src 'self' blob: data:",
              "frame-src 'self' https://cal.com https://*.cal.com https://salmenkhelifi.substack.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ["remark-frontmatter", "remark-mdx-frontmatter"],
    rehypePlugins: [],
  },
});

const configWithMDX = withMDX(nextConfig);

// Source-map upload activates only when a server-side personal key is present
// (Netlify env POSTHOG_API_KEY, never committed). Without it the build is
// byte-identical to before: no public source maps, no behavior change.
export default process.env.POSTHOG_API_KEY
  ? withPostHogConfig(configWithMDX, {
      personalApiKey: process.env.POSTHOG_API_KEY,
      projectId: process.env.POSTHOG_PROJECT_ID ?? "252702",
      host: "https://us.posthog.com",
      sourcemaps: { enabled: true, deleteAfterUpload: true },
    })
  : configWithMDX;

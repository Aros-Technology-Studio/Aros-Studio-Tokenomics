import type { NextConfig } from 'next';
import path from 'path';

/** Internal URL of portal Nest edge (server-side rewrite target). */
const edgeUrl = (
  process.env.PORTAL_EDGE_URL ??
  process.env.NEXT_PUBLIC_PORTAL_API_URL ??
  'http://127.0.0.1:3100'
).replace(/\/$/, '');

const nextConfig: NextConfig = {
  // no floating Next.js badge in development screenshots/previews
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname),
  // Home / tunnel: browser calls same origin /v1/* → edge BFF
  async rewrites() {
    return {
      // Home and Resources are owner-approved static pages (public/home.html,
      // public/resources.html); beforeFiles so they win over the app routes.
      // Resources is the Blog: index and articles are generated static pages.
      beforeFiles: [
        // Georgian twin of the home page, chosen by the `ast.locale=ka` cookie
        // (spec: docs/portal/PORTAL-GEORGIAN.md).
        {
          source: '/',
          has: [{ type: 'cookie', key: 'ast.locale', value: 'ka' }],
          destination: '/home.ka.html',
        },
        { source: '/', destination: '/home.html' },
        // Georgian twin of the laboratory page (spec: docs/portal/TECHNOLOGIC-LAB.md).
        {
          source: '/technologic',
          has: [{ type: 'cookie', key: 'ast.locale', value: 'ka' }],
          destination: '/technologic.ka.html',
        },
        { source: '/technologic', destination: '/technologic.html' },
        { source: '/resources', destination: '/resources.html' },
        { source: '/resources/blog', destination: '/resources.html' },
        { source: '/resources/blog/:slug', destination: '/blog-pages/:slug.html' },
      ],
      afterFiles: [
        {
          source: '/v1/:path*',
          destination: `${edgeUrl}/v1/:path*`,
        },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;

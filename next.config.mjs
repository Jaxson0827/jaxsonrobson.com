/** @type {import('next').NextConfig} */

// Pages from the old version of the site. They now point at the matching
// section of the single-page site so old links and search results still work.
// Temporary (307) on purpose: a future redesign may bring some of them back.
const retiredRoutes = [
  { source: "/resume", destination: "/" },
  // The resume PDF was taken down in December 2026.
  { source: "/resume.pdf", destination: "/" },
  { source: "/contact", destination: "/#contact" },
  { source: "/about", destination: "/" },
  { source: "/strategy/:path*", destination: "/" },
  { source: "/projects", destination: "/#projects" },
  { source: "/intellectual-capital/:path*", destination: "/" },
  { source: "/writing/:path*", destination: "/" },
  { source: "/reading", destination: "/" },
];

const nextConfig = {
  async redirects() {
    return retiredRoutes.map((route) => ({ ...route, permanent: false }));
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/writing",
        destination: "/intellectual-capital",
        permanent: true,
      },
      {
        source: "/writing/:path*",
        destination: "/intellectual-capital/:path*",
        permanent: true,
      },
      {
        source: "/projects",
        destination: "/strategy",
        permanent: true,
      },
      {
        source: "/projects/:path*",
        destination: "/strategy/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

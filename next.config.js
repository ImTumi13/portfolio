/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async redirects() {
    return [
      { source: "/projects/havenly", destination: "/projects/stay-finder", permanent: true },
      { source: "/images/havenly.svg", destination: "/images/stay-finder/illustration.svg", permanent: true },
      { source: "/projects/nexus", destination: "/projects/nexux", permanent: true },
      { source: "/images/nexus/:path*", destination: "/images/nexux/:path*", permanent: true },
    ];
  },
};

module.exports = nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/admissions",
        destination: "/book-demo",
        permanent: true,
      },
      {
        source: "/courses/cyber-security",
        destination: "/courses/cyber-security-and-ethical-hacking",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/terms-and-conditions",
        permanent: true,
      },
      {
        source: "/refund",
        destination: "/refund-policy",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

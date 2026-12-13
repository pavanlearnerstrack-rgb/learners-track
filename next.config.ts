import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react", "lucide-react"],
  },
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
      {
        source: "/miu/machine-learning-and-ai",
        destination: "/miu/machine-learning-ai",
        permanent: true,
      },
      {
        source: "/miu/robotics-and-artificial-intelligence",
        destination: "/miu/robotics-artificial-intelligence",
        permanent: true,
      },
      {
        source: "/miu/computer-sciences-and-ites",
        destination: "/miu/computer-sciences-ites",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

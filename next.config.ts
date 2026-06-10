import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/neogeo.zip",
        destination:
          "https://pub-d5560971e9b0462a9d7ae6baa8897719.r2.dev/mame/neogeo.zip",
      },
      {
        source: "/hod2bios.zip",
        destination: "/roms/mame/houseofthedead2/hod2bios.zip",
      },
      {
        source: "/naomi.zip",
        destination: "/roms/mame/naomi.zip",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/embed/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          {
            key: "Cross-Origin-Embedder-Policy",
            value: "credentialless",
          },
        ],
      },
      {
        source: "/roms/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const strapiUrl = new URL(process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337");

const nextConfig: NextConfig = {
  images: {
    // Strapi отдаёт url картинок относительным (/uploads/...), мы достраиваем
    // его до абсолютного — а next/image пускает только явно разрешённые хосты.
    remotePatterns: [
      {
        protocol: strapiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: strapiUrl.hostname,
        port: strapiUrl.port || undefined,
        pathname: "/uploads/**",
      },
    ],
  },
};

export default createNextIntlPlugin()(nextConfig);

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://mythronpharma.in/sitemap.xml",
    host: "https://mythronpharma.in",
  };
}

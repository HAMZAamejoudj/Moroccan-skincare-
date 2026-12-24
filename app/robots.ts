import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const IS_PRODUCTION =
  process.env.VERCEL_ENV !== "preview" &&
  process.env.NEXT_PUBLIC_SITE_ENV !== "staging" &&
  process.env.NEXT_PUBLIC_SITE_ENV !== "preview";

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

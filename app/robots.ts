import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

/**
 * Indexing is controlled by NEXT_PUBLIC_SITE_INDEXABLE.
 * Leave it unset (or "false") until the site is ready for the public.
 */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}

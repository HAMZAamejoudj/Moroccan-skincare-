import type { MetadataRoute } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { SITE_URL, SITE_ROUTES, localePath } from "@/lib/site";
import { PRODUCTS_DATA, getProductLocales, isPublished } from "@/lib/products-data";
import { primaryImage } from "@/lib/catalog";
import { BLOG_ARTICLES, getBlogLocales } from "@/lib/blog-data";

export const dynamic = "force-static";

/** Reciprocal hreflang set, limited to the locales the page really exists in. */
function alternates(available: readonly Locale[], pathFor: (l: Locale) => string) {
  const languages: Record<string, string> = {};
  for (const l of available) languages[l] = `${SITE_URL}${pathFor(l)}`;
  languages["x-default"] = `${SITE_URL}${pathFor(available.includes(defaultLocale) ? defaultLocale : available[0])}`;
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const standard: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    SITE_ROUTES.map((route) => ({
      url: `${SITE_URL}${localePath(locale, route)}`,
      changeFrequency: route === "blog" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "moroccan-organic-skincare" ? 1 : route === "products" ? 0.9 : 0.7,
      alternates: alternates(locales, (l) => localePath(l, route)),
    }))
  );

  const products: MetadataRoute.Sitemap = PRODUCTS_DATA.filter(isPublished).flatMap((p) => {
    const avail = getProductLocales(p);
    return avail.map((locale) => ({
      url: `${SITE_URL}/${locale}/products/${p.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE_URL}${primaryImage(p)}`],
      alternates: alternates(avail, (l) => `/${l}/products/${p.slug}/`),
    }));
  });

  const blog: MetadataRoute.Sitemap = BLOG_ARTICLES.flatMap((a) => {
    const avail = getBlogLocales(a);
    return avail.map((locale) => ({
      url: `${SITE_URL}/${locale}/blog/${a.slug}/`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [`${SITE_URL}${a.image}`],
      alternates: alternates(avail, (l) => `/${l}/blog/${a.slug}/`),
    }));
  });

  return [...standard, ...products, ...blog];
}

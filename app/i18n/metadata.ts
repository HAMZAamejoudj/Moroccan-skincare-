import type { Metadata } from "next";
import type { Locale } from "./config";
import { defaultLocale, locales, localeOgMap } from "./config";
import { getDictionary } from "./get-dictionary";
import { SITE_URL } from "@/lib/site";

const siteUrl = SITE_URL;
const OG_IMAGE = `${siteUrl}/assets/favicon/og-image.png`;

/**
 * Reciprocal hreflang map for a locale-prefixed path.
 * `available` lets content that is not yet translated into every language
 * (e.g. a blog article without a Spanish version) omit the missing alternates.
 */
export function buildLanguageAlternates(
  pathWithoutLocale: string,
  available: readonly Locale[] = locales
): Record<string, string> {
  const langs: Record<string, string> = {};
  for (const loc of available) langs[loc] = `${siteUrl}/${loc}${pathWithoutLocale}`;
  const xDefault = available.includes(defaultLocale) ? defaultLocale : available[0];
  langs["x-default"] = `${siteUrl}/${xDefault}${pathWithoutLocale}`;
  return langs;
}

type MetaInput = { title: string; description: string; keywords?: string[]; siteName?: string };

export function buildLocaleMetadata(
  locale: Locale,
  meta: MetaInput,
  path: string,
  ogType: "website" | "article" = "website",
  options: { available?: readonly Locale[]; image?: string } = {}
): Metadata {
  const url = `${siteUrl}${path}`;
  const pathWithoutLocale = path.replace(/^\/[^/]+/, "") || "/";
  const siteName = meta.siteName ?? getDictionary(locale).metadata.siteName;
  const image = options.image ?? OG_IMAGE;

  return {
    title: meta.title,
    description: meta.description,
    ...(meta.keywords ? { keywords: meta.keywords } : {}),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: url,
      languages: buildLanguageAlternates(pathWithoutLocale, options.available),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName,
      locale: localeOgMap[locale],
      alternateLocale: (options.available ?? locales)
        .filter((l) => l !== locale)
        .map((l) => localeOgMap[l]),
      images: [{ url: image, width: 1200, height: 630, alt: meta.title }],
      type: ogType,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  };
}

/**
 * Root homepage (/) is served directly on Vercel as the default English entry page.
 * Keep it indexable with a self-referential canonical and x-default hreflang.
 */
export function buildRootMetadata(): Metadata {
  const dict = getDictionary(defaultLocale);
  const base = buildLocaleMetadata(defaultLocale, dict.metadata, "/");
  return {
    ...base,
    alternates: {
      canonical: `${siteUrl}/`,
      languages: {
        ...base.alternates?.languages,
        "x-default": `${siteUrl}/`,
      },
    },
    openGraph: {
      ...base.openGraph,
      url: `${siteUrl}/`,
    },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).metadata, `/${locale}/`);
}

export function buildProductsMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).productsPage.metadata, `/${locale}/products/`);
}

export function buildPrivateLabelMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).privateLabelPage.metadata, `/${locale}/private-label/`);
}

export function buildBlogMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).blogPage.metadata, `/${locale}/blog/`);
}

export function buildBenefitsMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).benefitsPage.metadata, `/${locale}/benefits/`, "article");
}

export function buildContactMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).contactPage.metadata, `/${locale}/contact/`);
}

export function buildAboutMetadata(locale: Locale): Metadata {
  return buildLocaleMetadata(locale, getDictionary(locale).aboutPage.metadata, `/${locale}/about/`);
}

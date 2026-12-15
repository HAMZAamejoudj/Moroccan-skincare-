import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { PRODUCTS_DATA, getProductContent, isPublished, type ProductData } from "@/lib/products-data";
import { visibleImages } from "@/lib/business-claims";

/** The three catalogue groups shown as filters (each holds 3–5 products). */
export type CatalogGroup = "oils" | "hammam" | "powders";

const GROUP_BY_SLUG: Record<string, CatalogGroup> = {
  "organic-argan-oil": "oils",
  "food-grade-argan-oil": "oils",
  "prickly-pear-seed-oil": "oils",
  "organic-jojoba-oil": "oils",
  "black-seed-oil": "oils",
  "moroccan-black-soap": "hammam",
  "kessa-exfoliating-glove": "hammam",
  "moroccan-rose-water": "hammam",
  "orange-blossom-water": "hammam",
  "handmade-pumice-stone": "hammam",
  "moroccan-ghassoul-clay": "powders",
  "moroccan-red-clay": "powders",
  "blue-nila-powder": "powders",
  "aker-fassi-powder": "powders",
  "tbrima-powder": "powders",
  "sidr-powder": "powders",
  "face-cleanser": "hammam",
  "body-milk-lotion": "hammam",
  "rosemary-shampoo": "hammam",
  "hair-oil": "oils",
};

export type CatalogCard = {
  slug: string;
  group: CatalogGroup;
  name: string;
  summary: string;
  moq: string;
  image: string;
  href: string;
  searchText: string;
};

export function primaryImage(product: ProductData): string {
  return visibleImages([product.image, ...product.gallery])[0] ?? product.image;
}

export function toCatalogCard(product: ProductData, locale: Locale, dict: Dictionary): CatalogCard {
  const content = getProductContent(product, locale);
  const items = dict.benefitsPage.items as Record<string, { name: string } | undefined>;
  const name = items[product.slug]?.name ?? content.title;
  return {
    slug: product.slug,
    group: GROUP_BY_SLUG[product.slug] ?? "powders",
    name,
    summary: content.lead,
    moq: content.moq || product.moq,
    image: primaryImage(product),
    href: `/${locale}/products/${product.slug}/`,
    searchText: [name, content.title, content.subtitle, product.specs.inci, product.specs.botanicalName].join(" ").toLowerCase(),
  };
}

/** Published products only (drafts are never listed). */
export function getCatalogCards(locale: Locale, dict: Dictionary): CatalogCard[] {
  return PRODUCTS_DATA.filter(isPublished).map((p) => toCatalogCard(p, locale, dict));
}

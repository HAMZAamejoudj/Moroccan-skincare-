import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import JsonLd from "@/components/JsonLd";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { isLocale, localeOgMap, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildLocaleMetadata } from "@/i18n/metadata";
import { ORG_ID, ORG_NAME, SITE_URL } from "@/lib/site";
import {
  PRODUCTS_DATA,
  getProductBySlug,
  getProductContent,
  getProductLocales,
  getRelatedProducts,
  isPublished,
} from "@/lib/products-data";
import { primaryImage } from "@/lib/catalog";
import { sanitizeProduct, visibleImages } from "@/lib/business-claims";
import ProductDetailClient from "./ProductDetailClient";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

/** Only generate a localized URL when the product actually has content in that language. */
export function generateStaticParams() {
  return PRODUCTS_DATA.flatMap((product) =>
    getProductLocales(product).map((locale) => ({ locale, slug: product.slug }))
  );
}

const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};

  const content = getProductContent(product, localeParam);
  const meta = buildLocaleMetadata(
    localeParam,
    { title: content.metaTitle, description: content.metaDescription },
    `/${localeParam}/products/${slug}/`,
    "website",
    { available: getProductLocales(product), image: absolute(primaryImage(product)) }
  );
  if (isPublished(product)) return meta;
  // Draft: reviewable by the owner, never indexed or announced to search engines.
  return {
    ...meta,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    alternates: { canonical: meta.alternates?.canonical },
  };
}

const crumbs: Record<Locale, [string, string]> = {
  en: ["Home", "Products"],
  fr: ["Accueil", "Produits"],
  ar: ["الرئيسية", "المنتجات"],
  es: ["Inicio", "Productos"],
};

export default async function ProductDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) notFound();

  const locale = localeParam as Locale;
  const product = getProductBySlug(slug);
  if (!product || !getProductLocales(product).includes(locale)) notFound();

  const dict = getDictionary(locale);
  const content = getProductContent(product, locale);
  const related = getRelatedProducts(slug, 4);
  const url = `${SITE_URL}/${locale}/products/${slug}/`;

  // Product structured data. No price/offer data is published: the business quotes per
  // order, and Google's policies forbid placeholder or invented prices. Add a real Offer
  // here only once public price lists exist.
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: content.title,
    description: content.metaDescription,
    image: visibleImages([product.image, ...product.gallery.filter((g) => g !== product.image)]).filter((src) => !src.endsWith(".svg")).map(absolute),
    url,
    sku: product.slug,
    category: product.category,
    inLanguage: localeOgMap[locale].replace("_", "-"),
    brand: { "@type": "Brand", name: ORG_NAME },
    manufacturer: { "@id": ORG_ID },
    countryOfOrigin: { "@type": "Country", name: "Morocco" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "INCI", value: product.specs.inci },
      { "@type": "PropertyValue", name: "Botanical / mineral source", value: product.specs.botanicalName },
      { "@type": "PropertyValue", name: "MOQ", value: content.moq || product.moq },
    ],
  };

  const faqSchema = content.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: content.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: crumbs[locale][0], item: `${SITE_URL}/${locale}/` },
      { "@type": "ListItem", position: 2, name: crumbs[locale][1], item: `${SITE_URL}/${locale}/products/` },
      { "@type": "ListItem", position: 3, name: content.title, item: url },
    ],
  };

  return (
    <>
      {isPublished(product) && <JsonLd data={productSchema} />}
      {isPublished(product) && faqSchema && <JsonLd data={faqSchema} />}
      {isPublished(product) && <JsonLd data={breadcrumbSchema} />}
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
            <LeadGenModal />
            <Header />
            <main className="flex-1">
              <ProductDetailClient
                product={sanitizeProduct(product)}
                locale={locale}
                relatedProducts={related.map(sanitizeProduct)}
              />
            </main>
            <Footer />
          </div>
        </LocaleShell>
      </LocaleProvider>
    </>
  );
}

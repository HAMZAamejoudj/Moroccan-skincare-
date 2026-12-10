import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import JsonLd from "@/components/JsonLd";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_URL } from "@/lib/site";
import {
  BLOG_ARTICLES,
  getBlogArticleBySlug,
  getBlogLocales,
  getRelatedBlogArticles,
} from "@/lib/blog-data";
import { buildLocaleMetadata } from "@/i18n/metadata";
import BlogDetailClient from "./BlogDetailClient";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return BLOG_ARTICLES.flatMap((article) =>
    getBlogLocales(article).map((locale) => ({ locale, slug: article.slug }))
  );
}

const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  if (!isLocale(localeParam)) return {};
  const article = getBlogArticleBySlug(slug);
  if (!article) return {};
  const content = article[localeParam] ?? article.en;
  return buildLocaleMetadata(
    localeParam,
    { title: content.metaTitle, description: content.metaDescription },
    `/${localeParam}/blog/${slug}/`,
    "article",
    { available: getBlogLocales(article), image: absolute(article.image) }
  );
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const article = getBlogArticleBySlug(slug);

  if (!article || !getBlogLocales(article).includes(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const content = article[locale] ?? article.en;
  const related = getRelatedBlogArticles(slug, 6)
    .filter((a) => getBlogLocales(a).includes(locale))
    .slice(0, 3);
  const canonicalUrl = `${SITE_URL}/${locale}/blog/${slug}/`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.metaDescription,
    image: article.image.startsWith("http")
      ? article.image
      : `${SITE_URL}${article.image}`,
    datePublished: article.date,
    dateModified: article.updated ?? article.date,
    ...(article.references?.length
      ? {
          citation: article.references.map((r) => ({
            "@type": "CreativeWork",
            name: r.title,
            url: r.url,
          })),
        }
      : {}),
    inLanguage: locale,
    about: { "@type": "Thing", name: content.title },
    author: {
      "@type": "Organization",
      name: "Moroccan Skin Care",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Moroccan Skin Care",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logo-horizontal.webp`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const faqSchema = content.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: locale,
        mainEntity: content.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen flex flex-col bg-background">
            <LeadGenModal />
            <Header />
            <main className="flex-1">
              <BlogDetailClient
                article={article}
                locale={locale}
                relatedArticles={related}
              />
            </main>
            <Footer />
          </div>
        </LocaleShell>
      </LocaleProvider>
    </>
  );
}


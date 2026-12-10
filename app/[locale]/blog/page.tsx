import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBlogMetadata } from "@/i18n/metadata";
import { buildPageSchema } from "@/lib/schema";
import { getBlogArticlesForLocale } from "@/lib/blog-data";
import { SITE_URL } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildBlogMetadata(locale);
}

const READ: Record<Locale, string> = { en: "Read the guide", fr: "Lire le guide", ar: "اقرأ الدليل", es: "Leer la guía" };

export default async function BlogIndexPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDictionary(locale);
  const b = dict.blogIndex;
  const articles = getBlogArticlesForLocale(locale);

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: articles.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/${locale}/blog/${a.slug}/`,
      name: (a[locale] ?? a.en).title,
    })),
  };

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "blog", dict)} />
      <JsonLd data={listSchema} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen">
            <LeadGenModal />
            <Header />
            <main>
              <PageHeader eyebrow={b.eyebrow} title={b.title} lead={b.lead}>
                <Link href={`/${locale}/benefits/`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                  {b.benefitsCta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </PageHeader>
              <section className="section-padding bg-background">
                <div className="container-narrow grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {articles.map((a, i) => {
                    const c = a[locale] ?? a.en;
                    const href = `/${locale}/blog/${a.slug}/`;
                    return (
                      <article key={a.slug} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50">
                        <Link href={href} className="relative block aspect-[16/10] overflow-hidden bg-muted" tabIndex={-1} aria-hidden="true">
                          <Image src={a.image} alt="" fill priority={i < 3} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                        </Link>
                        <div className="flex flex-1 flex-col p-5">
                          <p className="mb-2 text-xs font-semibold text-primary">{c.badge} · {c.readTime}</p>
                          <h2 className="mb-2 text-lg font-semibold leading-snug text-foreground">
                            <Link href={href} className="hover:text-primary">{c.title}</Link>
                          </h2>
                          <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">{c.excerpt}</p>
                          <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                            {READ[locale]}
                            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            </main>
            <Footer />
          </div>
        </LocaleShell>
      </LocaleProvider>
    </>
  );
}

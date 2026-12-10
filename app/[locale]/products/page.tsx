import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import ProductCatalog from "@/components/ProductCatalog";
import LocaleShell from "@/components/LocaleShell";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildProductsMetadata } from "@/i18n/metadata";
import JsonLd from "@/components/JsonLd";
import { buildPageSchema } from "@/lib/schema";
import { getCatalogCards } from "@/lib/catalog";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildProductsMetadata(locale);
}

export default async function ProductsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDictionary(locale);
  const t = dict.productsPage;
  const cards = getCatalogCards(locale, dict);

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "products", dict)} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen">
            <LeadGenModal />
            <Header />
            <main>
              <PageHeader
                eyebrow={t.hero.badge}
                title={`${t.hero.title} ${t.hero.titleHighlight}`}
                lead={t.hero.description}
                points={t.highlights.map((h) => `${h.title} — ${h.description}`)}
              />

              <section className="section-padding bg-background" aria-label={t.catalog.title}>
                <div className="container-narrow">
                  <ProductCatalog cards={cards} locale={locale} />
                </div>
              </section>

              <section className="border-t border-border bg-muted/50 py-14">
                <div className="container-narrow flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <h2 className="mb-2 text-2xl font-bold text-foreground">{t.cta.title}</h2>
                    <p className="text-muted-foreground">{t.cta.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg">
                      <Link href={`/${locale}/contact/`}>
                        {t.cta.requestQuote}
                        <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href={`/${locale}/private-label/`}>{t.cta.privateLabel}</Link>
                    </Button>
                  </div>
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

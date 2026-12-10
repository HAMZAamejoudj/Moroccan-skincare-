import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, FlaskConical, Leaf, ShieldAlert, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBenefitsMetadata } from "@/i18n/metadata";
import { buildPageSchema } from "@/lib/schema";
import { PRODUCTS_DATA, getProductBySlug } from "@/lib/products-data";
import { getBlogArticleBySlug } from "@/lib/blog-data";

type PageProps = { params: Promise<{ locale: string }> };

/** Product slug -> educational blog article slug. */
const GUIDE_FOR_PRODUCT: Record<string, string> = {
  "organic-argan-oil": "cosmetic-argan-oil",
  "food-grade-argan-oil": "food-grade-argan-oil",
  "prickly-pear-seed-oil": "prickly-pear-seed-oil",
  "moroccan-black-soap": "moroccan-black-soap",
  "moroccan-ghassoul-clay": "moroccan-ghassoul-clay",
  "blue-nila-powder": "blue-nila-powder",
  "aker-fassi-powder": "aker-fassi-powder",
  "tbrima-powder": "tbrima-powder",
  "sidr-powder": "sidr-powder",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildBenefitsMetadata(locale);
}

export default async function BenefitsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDictionary(locale);
  const t = dict.benefitsPage;
  const items = t.items as Record<string, (typeof t.items)["organic-argan-oil"]>;
  const order = PRODUCTS_DATA.map((p) => p.slug).filter((s) => items[s]);
  const nameOf = (slug: string) => items[slug]?.name ?? slug;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "benefits", dict)} />
      <JsonLd data={faqSchema} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen">
            <LeadGenModal />
            <Header />
            <main>
              <section className="pt-28 pb-12 md:pt-36 md:pb-16 bg-muted/30 border-b border-border">
                <div className="container-narrow max-w-4xl">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-primary tracking-widest uppercase mb-4">
                    <Leaf className="h-4 w-4" /> {t.hero.badge}
                  </span>
                  <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
                    {t.hero.title} <span className="text-primary">{t.hero.titleHighlight}</span>
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">{t.hero.description}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.intro}</p>
                </div>
              </section>

              <section className="section-padding bg-background" aria-labelledby="needs-title">
                <div className="container-narrow">
                  <h2 id="needs-title" className="text-2xl md:text-3xl font-bold text-foreground mb-8">{t.needsTitle}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {t.needs.map((need) => (
                      <div key={need.need} className="rounded-xl border border-border bg-card p-6">
                        <h3 className="text-base font-bold text-foreground mb-3">{need.need}</h3>
                        <ul className="flex flex-wrap gap-2 mb-4">
                          {need.slugs.map((slug) => (
                            <li key={slug}>
                              <a href={`#${slug}`} className="inline-block rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors">
                                {nameOf(slug)}
                              </a>
                            </li>
                          ))}
                        </ul>
                        <p className="text-sm text-muted-foreground leading-relaxed">{need.tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section-padding bg-muted/30" aria-labelledby="ingredients-title">
                <div className="container-narrow">
                  <h2 id="ingredients-title" className="text-2xl md:text-3xl font-bold text-foreground mb-10">{t.labels.ingredientsTitle}</h2>
                  <div className="space-y-8">
                    {order.map((slug) => {
                      const it = items[slug];
                      const product = getProductBySlug(slug)!;
                      const guideSlug = GUIDE_FOR_PRODUCT[slug];
                      const guide = guideSlug ? getBlogArticleBySlug(guideSlug) : undefined;
                      const hasGuide = Boolean(guide && guide[locale]);
                      return (
                        <article key={slug} id={slug} className="scroll-mt-28 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 rounded-xl border border-border bg-card p-6">
                          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                            <Image src={product.image} alt={it.name} fill sizes="(max-width: 768px) 100vw, 220px" className="object-cover" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-foreground mb-2">{it.name}</h3>
                            <p className="text-sm text-foreground/90 leading-relaxed mb-4"><strong>{t.labels.whatItIs}:</strong> {it.whatItIs}</p>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-sm">
                              <div>
                                <p className="font-semibold text-foreground mb-2 flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />{t.labels.keyBenefits}</p>
                                <ul className="space-y-1.5 text-muted-foreground">
                                  {it.benefits.map((b) => (
                                    <li key={b} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" /><span>{b}</span></li>
                                  ))}
                                </ul>
                                <p className="mt-3 text-muted-foreground"><strong className="text-foreground">{t.labels.bestFor}:</strong> {it.bestFor}</p>
                              </div>
                              <div className="space-y-3 text-muted-foreground">
                                <p><strong className="text-foreground flex items-center gap-2"><BookOpen className="h-4 w-4 text-primary" />{t.labels.traditional}</strong>{it.traditional}</p>
                                <p><strong className="text-foreground flex items-center gap-2"><FlaskConical className="h-4 w-4 text-primary" />{t.labels.evidence}</strong>{it.evidence}</p>
                                <p><strong className="text-foreground flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-primary" />{t.labels.caution}</strong>{it.caution}</p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-4 mt-5 text-sm font-semibold">
                              <Link href={`/${locale}/products/${slug}/`} className="inline-flex items-center gap-1 text-primary hover:underline">
                                {t.labels.viewProduct} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                              </Link>
                              {hasGuide && (
                                <Link href={`/${locale}/blog/${guideSlug}/`} className="inline-flex items-center gap-1 text-foreground hover:text-primary hover:underline">
                                  {t.labels.readGuide} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                                </Link>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="section-padding bg-background" aria-labelledby="faq-title">
                <div className="container-narrow max-w-3xl">
                  <h2 id="faq-title" className="text-2xl md:text-3xl font-bold text-foreground mb-6">{t.labels.faqTitle}</h2>
                  <div className="divide-y divide-border rounded-xl border border-border bg-card">
                    {t.faq.map((f) => (
                      <details key={f.q} className="group p-5">
                        <summary className="cursor-pointer font-semibold text-foreground list-none flex justify-between gap-4">{f.q}<span className="text-primary group-open:rotate-45 transition-transform">+</span></summary>
                        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                      </details>
                    ))}
                  </div>
                  <div className="mt-12 rounded-xl border border-border bg-muted/40 p-8 text-center">
                    <h2 className="text-xl font-bold text-foreground mb-2">{t.labels.ctaTitle}</h2>
                    <p className="text-sm text-muted-foreground mb-5">{t.labels.ctaText}</p>
                    <Button asChild><Link href={`/${locale}/contact/`}>{t.labels.ctaButton}</Link></Button>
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

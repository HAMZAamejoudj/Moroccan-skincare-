import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, CheckCircle2, FileCheck2, PackageCheck, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import ProductCard from "@/components/ProductCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import JsonLd from "@/components/JsonLd";
import { buildPageSchema } from "@/lib/schema";
import HeroSlider from "@/components/HeroSlider";
import { getCatalogCards } from "@/lib/catalog";
import { getBlogArticlesForLocale } from "@/lib/blog-data";
import { whatsappUrl } from "@/lib/contact";

const SERVICE_ICONS = [Boxes, PackageCheck, Sparkles] as const;
const VIEW: Record<Locale, string> = { en: "View product", fr: "Voir le produit", ar: "عرض المنتج", es: "Ver producto" };

function SectionHeading({ eyebrow, title, subtitle, center }: { eyebrow: string; title: string; subtitle?: string; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="text-2xl font-bold leading-tight text-foreground md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export default function HomePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const h = dict.home;
  const cards = getCatalogCards(locale, dict);
  const featured = cards.slice(0, 8);
  const cardBySlug = Object.fromEntries(cards.map((c) => [c.slug, c]));
  const articles = getBlogArticlesForLocale(locale).slice(0, 3);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "moroccan-organic-skincare", dict)} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen bg-background text-foreground">
            <LeadGenModal />
            <Header />
            <main>
              {/* 1. Hero */}
              <HeroSlider
                locale={locale}
                primaryCta={h.hero.primaryCta}
                secondaryCta={h.hero.secondaryCta}
                facts={h.hero.facts}
              />

              {/* 2. Catalogue */}
              <section className="section-padding bg-background" id="products">
                <div className="container-narrow">
                  <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                    <SectionHeading eyebrow={h.catalog.eyebrow} title={h.catalog.title} subtitle={h.catalog.subtitle} />
                    <Link href={p("/products/")} className="mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                      {h.catalog.viewAll}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {featured.map((card) => (
                      <ProductCard key={card.slug} card={card} moqLabel={dict.featuredProducts.labels.moq} ctaLabel={VIEW[locale]} />
                    ))}
                  </div>
                </div>
              </section>

              {/* 3. Services */}
              <section className="section-padding border-y border-border/60 bg-[#faf8f3]" id="why-us">
                <div className="container-narrow">
                  <SectionHeading eyebrow={h.services.eyebrow} title={h.services.title} />
                  <div className="grid gap-6 md:grid-cols-3">
                    {h.services.items.map((s, i) => {
                      const Icon = SERVICE_ICONS[i] ?? Boxes;
                      return (
                        <div key={s.title} className="flex flex-col rounded-2xl border border-border/80 bg-card p-6 shadow-xs transition-shadow hover:shadow-md">
                          <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0f384e] text-[#d8be74]">
                            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <h3 className="mb-2 text-lg font-semibold text-foreground">{s.title}</h3>
                          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                          <ul className="mb-6 space-y-2">
                            {s.points.map((pt) => (
                              <li key={pt} className="flex gap-2 text-sm text-foreground">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                                {pt}
                              </li>
                            ))}
                          </ul>
                          <Link href={p(s.href)} className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                            {s.cta}
                            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* 4. Ordering process */}
              <section className="section-padding bg-background">
                <div className="container-narrow">
                  <SectionHeading eyebrow={h.process.eyebrow} title={h.process.title} />
                  <ol className="grid gap-6 md:grid-cols-4">
                    {h.process.steps.map((s, i) => (
                      <li key={s.title} className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
                        <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0f384e] text-sm font-bold text-[#d8be74]">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mb-2 text-base font-semibold text-foreground">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* 5. Hammam ritual */}
              <section className="section-padding border-y border-border/60 bg-[#faf8f3]">
                <div className="container-narrow grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-md">
                    <Image src="/image/moroccan-black-soap-beldi-paste.webp" alt={h.ritual.imageAlt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div>
                    <SectionHeading eyebrow={h.ritual.eyebrow} title={h.ritual.title} subtitle={h.ritual.text} />
                    <ol className="mb-8 space-y-3">
                      {h.ritual.steps.map((s, i) => (
                        <li key={s.slug} className="flex items-center gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f384e] text-sm font-bold text-[#d8be74]">{i + 1}</span>
                          <Link href={cardBySlug[s.slug]?.href ?? p("/products/")} className="font-medium text-foreground hover:text-primary hover:underline">
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ol>
                    <Link href={p("/benefits/")} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                      {h.ritual.cta}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>

              {/* 6. Documentation */}
              <section className="section-padding bg-background">
                <div className="container-narrow">
                  <SectionHeading eyebrow={h.quality.eyebrow} title={h.quality.title} subtitle={h.quality.text} />
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {h.quality.points.map((q) => (
                      <div key={q.title} className="rounded-2xl border border-border/80 bg-card p-6 shadow-xs">
                        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#0f384e]/10 text-[#0f384e]">
                          <FileCheck2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <h3 className="mb-1.5 text-base font-semibold text-foreground">{q.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{q.text}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-8 text-sm text-muted-foreground">{h.quality.note}</p>
                </div>
              </section>

              {/* 7. Guides */}
              <section className="section-padding border-y border-border/60 bg-[#faf8f3]">
                <div className="container-narrow">
                  <SectionHeading eyebrow={h.learn.eyebrow} title={h.learn.title} subtitle={h.learn.subtitle} />
                  <div className="grid gap-6 lg:grid-cols-4">
                    <Link href={p("/benefits/")} className="flex flex-col rounded-2xl bg-gradient-to-br from-[#0f384e] to-[#154c69] p-6 text-white shadow-md transition-transform hover:-translate-y-0.5">
                      <h3 className="mb-2 text-lg font-semibold text-white">{h.learn.benefitsTitle}</h3>
                      <p className="mb-6 text-sm leading-relaxed text-white/80">{h.learn.benefitsText}</p>
                      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#e6cf8b]">
                        {h.learn.benefitsCta}
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </span>
                    </Link>
                    {articles.map((a) => {
                      const c = a[locale] ?? a.en;
                      return (
                        <Link key={a.slug} href={p(`/blog/${a.slug}/`)} className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xs transition-shadow hover:border-primary/50 hover:shadow-md">
                          <div className="relative aspect-[16/10] bg-muted">
                            <Image src={a.image} alt="" fill sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
                          </div>
                          <div className="p-5">
                            <p className="mb-1 text-xs font-semibold text-primary">{c.readTime}</p>
                            <h3 className="line-clamp-3 text-base font-semibold leading-snug text-foreground group-hover:text-primary">{c.title}</h3>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <Link href={p("/blog/")} className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    {h.learn.articlesCta}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </section>

              <FAQSection />
              <CTASection />
            </main>
            <Footer />
          </div>
        </LocaleShell>
      </LocaleProvider>
    </>
  );
}

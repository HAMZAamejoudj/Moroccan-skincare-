import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Package, UserCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import PageHeader from "@/components/PageHeader";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPrivateLabelMetadata } from "@/i18n/metadata";
import JsonLd from "@/components/JsonLd";
import { buildPageSchema } from "@/lib/schema";
import { whatsappUrl } from "@/lib/contact";
import { PRODUCTS_DATA, getProductContent, isPublished } from "@/lib/products-data";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildPrivateLabelMetadata(locale);
}

const PHOTOS = [
  "/image/prickly-pear-seed-oil-dropper-bottle.webp",
  "/image/black-soap-argan-oil.webp",
  "/image/rhassoul-rose-face-mask.webp",
  "/image/organic-jojoba-oil.webp",
];

/** Split "5 Liters (Bulk) / 50 Units (OEM)" (any language) into bulk and private-label parts. */
function splitMoq(moq: string): [string, string] {
  const clean = moq.replace(/^(Dès|Desde|ابتداءً من)\s*/, "");
  const parts = clean.split(/\s\/\s(?![^()]*\))/).map((s) => s.replace(/\s*\([^)]*\)/g, "").trim());
  return parts.length > 1 ? [parts[0], parts[1]] : [parts[0], parts[0]];
}

export default async function PrivateLabelPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDictionary(locale);
  const t = dict.privateLabelV2;
  const names = dict.benefitsPage.items as Record<string, { name: string } | undefined>;
  const rows = PRODUCTS_DATA.filter(isPublished).map((p) => {
    const [bulk, pl] = splitMoq(getProductContent(p, locale).moq || p.moq);
    return { slug: p.slug, name: names[p.slug]?.name ?? getProductContent(p, locale).title, bulk, pl };
  });

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "private-label", dict)} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen">
            <LeadGenModal />
            <Header />
            <main>
              <PageHeader eyebrow={t.eyebrow} title={t.title} lead={t.lead} points={t.points}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg"><Link href={`/${locale}/contact/`}>{t.cta.quote}<ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Link></Button>
                  <Button asChild size="lg" variant="outline"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="me-2 h-4 w-4" />{t.cta.whatsapp}</a></Button>
                </div>
              </PageHeader>

              <section className="section-padding bg-background">
                <div className="container-narrow">
                  <h2 className="mb-10 text-2xl font-bold text-foreground md:text-3xl">{t.processTitle}</h2>
                  <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {t.process.map((s, i) => (
                      <li key={s.title} className="border-t-2 border-primary pt-4">
                        <span className="mb-2 block text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="mb-1 font-semibold text-foreground">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <section className="section-padding border-y border-border bg-muted/50">
                <div className="container-narrow grid gap-12 lg:grid-cols-2">
                  <div>
                    <h2 className="mb-6 text-2xl font-bold text-foreground md:text-3xl">{t.packagingTitle}</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {t.packaging.map((p) => (
                        <div key={p.title} className="rounded-lg border border-border bg-card p-5">
                          <Package className="mb-3 h-5 w-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                          <h3 className="mb-1 font-semibold text-foreground">{p.title}</h3>
                          <p className="text-sm text-muted-foreground">{p.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 self-start">
                    {PHOTOS.map((src) => (
                      <div key={src} className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                        <Image src={src} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section-padding bg-background">
                <div className="container-narrow">
                  <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl">{t.moqTitle}</h2>
                  <p className="mb-6 text-muted-foreground">{t.moqText}</p>
                  <div className="overflow-x-auto rounded-lg border border-border">
                    <table className="w-full min-w-[560px] text-sm">
                      <thead className="bg-muted/60">
                        <tr>{t.moqHead.map((h) => <th key={h} scope="col" className="px-5 py-3 text-start font-semibold text-foreground">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {rows.map((r) => (
                          <tr key={r.slug} className="border-t border-border">
                            <td className="px-5 py-3"><Link href={`/${locale}/products/${r.slug}/`} className="font-medium text-foreground hover:text-primary hover:underline">{r.name}</Link></td>
                            <td className="px-5 py-3 text-muted-foreground">{r.pl}</td>
                            <td className="px-5 py-3 text-muted-foreground">{r.bulk}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section className="section-padding border-y border-border bg-muted/50">
                <div className="container-narrow">
                  <h2 className="mb-8 text-2xl font-bold text-foreground md:text-3xl">{t.responsibilityTitle}</h2>
                  <div className="grid gap-6 md:grid-cols-2">
                    {[{ icon: Package, items: t.weProvide }, { icon: UserCheck, items: t.youProvide }].map((col, i) => (
                      <ul key={i} className="space-y-3 rounded-lg border border-border bg-card p-6">
                        {col.items.map((x) => (
                          <li key={x} className="flex gap-3 text-sm text-foreground">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />{x}
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </section>

              <section className="py-14">
                <div className="container-narrow flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <h2 className="mb-2 text-2xl font-bold text-foreground">{t.cta.title}</h2>
                    <p className="text-muted-foreground">{t.cta.text}</p>
                  </div>
                  <Button asChild size="lg"><Link href={`/${locale}/contact/`}>{t.cta.quote}<ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Link></Button>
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

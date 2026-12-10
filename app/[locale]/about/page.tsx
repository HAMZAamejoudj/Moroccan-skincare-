import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LeadGenModal from "@/components/LeadGenModal";
import LocaleShell from "@/components/LocaleShell";
import PageHeader from "@/components/PageHeader";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { locales, isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAboutMetadata } from "@/i18n/metadata";
import { buildPageSchema } from "@/lib/schema";
import { CONTACT_EMAIL, phoneDisplay, phoneTel } from "@/lib/contact";

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildAboutMetadata(locale);
}

const PHOTOS = ["/image/cosmetic-argan-oil-handmade.webp", "/image/moroccan-rose-water-distillate.webp", "/image/moroccan-ghassoul-clay-powder.webp"];

export default async function AboutPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale: Locale = localeParam;
  const dict = getDictionary(locale);
  const a = dict.aboutV2;
  const info = dict.contactPage.info;

  return (
    <>
      <JsonLd data={buildPageSchema(locale, "about", dict)} />
      <LocaleProvider locale={locale} dict={dict}>
        <LocaleShell locale={locale}>
          <div className="min-h-screen">
            <LeadGenModal />
            <Header />
            <main>
              <PageHeader eyebrow={a.eyebrow} title={a.title} lead={a.lead} />

              <section className="section-padding bg-background">
                <div className="container-narrow grid gap-12 lg:grid-cols-2">
                  <div>
                    <h2 className="mb-6 text-2xl font-bold text-foreground md:text-3xl">{a.whatTitle}</h2>
                    <div className="space-y-6">
                      {a.what.map((w) => (
                        <div key={w.title} className="border-s-2 border-primary ps-4">
                          <h3 className="mb-1 font-semibold text-foreground">{w.title}</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 self-start">
                    {PHOTOS.map((src) => (
                      <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                        <Image src={src} alt="" fill sizes="(max-width: 1024px) 33vw, 16vw" className="object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section-padding border-y border-border bg-muted/50">
                <div className="container-narrow">
                  <h2 className="mb-3 text-2xl font-bold text-foreground md:text-3xl">{a.originsTitle}</h2>
                  <p className="mb-8 max-w-2xl text-muted-foreground">{a.originsText}</p>
                  <div className="overflow-hidden rounded-lg border border-border bg-card">
                    <table className="w-full text-start text-sm">
                      <tbody>
                        {a.origins.map((o) => (
                          <tr key={o.region} className="border-b border-border last:border-0">
                            <th scope="row" className="w-2/5 px-5 py-4 text-start font-semibold text-foreground">
                              <MapPin className="me-2 inline h-4 w-4 text-primary" aria-hidden="true" />
                              {o.region}
                            </th>
                            <td className="px-5 py-4 text-muted-foreground">
                              <Link href={`/${locale}/products/${o.slug}/`} className="hover:text-primary hover:underline">{o.items}</Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <section className="section-padding bg-background">
                <div className="container-narrow grid gap-12 lg:grid-cols-2">
                  <div>
                    <h2 className="mb-6 text-2xl font-bold text-foreground md:text-3xl">{a.howTitle}</h2>
                    <ul className="space-y-3">
                      {a.how.map((h) => (
                        <li key={h} className="flex gap-3 text-foreground">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                          <span className="text-sm leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                    <h2 className="mb-3 mt-10 text-xl font-bold text-foreground">{a.logisticsTitle}</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">{a.logisticsText}</p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-6">
                    <h2 className="mb-5 text-xl font-bold text-foreground">{a.contactTitle}</h2>
                    <ul className="space-y-4 text-sm">
                      <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>{info.address.lines.join(", ")}</span></li>
                      <li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><a href={phoneTel} dir="ltr" className="hover:text-primary">{phoneDisplay}</a></li>
                      <li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:text-primary">{CONTACT_EMAIL}</a></li>
                      <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /><span>{info.hours.items.join(" · ")}</span></li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="border-t border-border bg-muted/50 py-14">
                <div className="container-narrow flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                  <div className="max-w-2xl">
                    <h2 className="mb-2 text-2xl font-bold text-foreground">{a.cta.title}</h2>
                    <p className="text-muted-foreground">{a.cta.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg"><Link href={`/${locale}/contact/`}>{a.cta.quote}<ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" /></Link></Button>
                    <Button asChild size="lg" variant="outline"><Link href={`/${locale}/products/`}>{a.cta.products}</Link></Button>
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

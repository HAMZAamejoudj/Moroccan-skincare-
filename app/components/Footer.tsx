"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useOptionalLocale } from "@/providers/LocaleProvider";
import { CONTACT_EMAIL, phoneDisplay, phoneTel, whatsappUrl } from "@/lib/contact";
import { getBlogArticlesForLocale } from "@/lib/blog-data";

const logoVertical = "/moroccan-skin-care-logo.svg";

const SHIPPING_LOGOS = [
  { src: "/assets/partners/dhl.webp", alt: "DHL Express", bg: "bg-[#ffcc00]" },
  { src: "/assets/partners/fedex.webp", alt: "FedEx", bg: "bg-[#2b1f4d]" },
  { src: "/assets/partners/ups.svg", alt: "UPS", bg: "bg-white" },
  { src: "/assets/partners/aramex.webp", alt: "Aramex", bg: "bg-white" },
  { src: "/assets/partners/tnt.webp", alt: "TNT", bg: "bg-white" },
  { src: "/assets/partners/chronopost.webp", alt: "Chronopost", bg: "bg-white" },
  { src: "/assets/partners/ems.webp", alt: "EMS", bg: "bg-white" },
] as const;

const PAYMENT_LOGOS = [
  { src: "/assets/payments/credit.webp", alt: "Visa / Mastercard / Credit Card", bg: "bg-white" },
  { src: "/assets/payments/stripe.svg", alt: "Stripe", bg: "bg-white" },
  { src: "/assets/payments/wise.webp", alt: "Wise", bg: "bg-[#163300]" },
  { src: "/assets/payments/tijaribank.webp", alt: "Attijariwafa Bank", bg: "bg-[#1f1f23]" },
  { src: "/assets/payments/western_union.webp", alt: "Western Union", bg: "bg-white" },
  { src: "/assets/payments/moneygram.webp", alt: "MoneyGram", bg: "bg-[#18181b]" },
] as const;

const RESOURCES_LABEL = {
  en: "Guides & Resources",
  fr: "Guides & Ressources",
  ar: "أدلة وموارد",
  es: "Guías y Recursos",
} as const;

const Footer = () => {
  const { locale, dict } = useOptionalLocale();
  const prefix = `/${locale}`;
  const f = dict.footer;
  const topArticles = getBlogArticlesForLocale(locale).slice(0, 5);

  return (
    <footer id="contact" dir="ltr" className="relative bg-[#0a2737] text-white section-padding overflow-hidden text-left">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="container-narrow relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-3">
            <Link href={`${prefix}/`}>
              <Image
                src={logoVertical}
                alt={f.logoAlt}
                width={130}
                height={104}
                className="h-24 w-auto mb-5 brightness-0 invert cursor-pointer hover:opacity-80 transition-opacity"
              />
            </Link>
            <p className="text-white/75 leading-relaxed text-sm mb-5">{f.about}</p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <strong className="block text-xs font-bold uppercase tracking-widest mb-5 text-[#e6cf8b]">
              {f.quickLinks}
            </strong>
            <ul className="space-y-2.5">
              <li>
                <Link href={`${prefix}/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.home}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/products/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.products}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/private-label/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.privateLabel}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/benefits/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.benefits}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/about/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.about}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/blog/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.blog}
                </Link>
              </li>
              <li>
                <Link href={`${prefix}/contact/`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {f.links.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides & Resources */}
          <div className="lg:col-span-3">
            <strong className="block text-xs font-bold uppercase tracking-widest mb-5 text-[#e6cf8b]">
              {RESOURCES_LABEL[locale]}
            </strong>
            <ul className="space-y-2.5">
              {topArticles.map((article) => {
                const content = article[locale] ?? article.en;
                const shortTitle = content.title.split(":")[0].split("—")[0].trim();
                return (
                  <li key={article.slug}>
                    <Link
                      href={`${prefix}/blog/${article.slug}/`}
                      className="text-white/75 hover:text-white transition-colors text-sm line-clamp-1 leading-snug"
                    >
                      {shortTitle}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-4">
            <strong className="block text-xs font-bold uppercase tracking-widest mb-5 text-[#e6cf8b]">
              {f.contactUs}
            </strong>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#d8be74] mt-1 flex-shrink-0" />
                <span className="text-white/75 text-sm leading-snug">
                  Zone industriel, 40110 Marrakesh, Morocco
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#d8be74] flex-shrink-0" />
                <a href={phoneTel} dir="ltr" className="text-white/75 hover:text-white transition-colors text-sm">
                  {phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="h-4 w-4 text-[#d8be74] flex-shrink-0" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-white transition-colors text-sm"
                >
                  {f.whatsappCta}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#d8be74] flex-shrink-0" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/75 hover:text-white transition-colors text-sm">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Shipping Partners & Payment Methods with dedicated light backgrounds */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <strong className="block text-xs font-bold uppercase tracking-widest mb-4 text-[#e6cf8b]">
              {f.shippingPartners}
            </strong>
            <ul className="flex flex-wrap items-center gap-2.5">
              {SHIPPING_LOGOS.map((item) => (
                <li
                  key={item.src}
                  className={`flex h-10 items-center justify-center rounded-lg px-3 py-1.5 shadow-xs border border-white/15 ${item.bg}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={84}
                    height={28}
                    className="h-6 w-auto max-w-[84px] object-contain"
                    unoptimized
                  />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <strong className="block text-xs font-bold uppercase tracking-widest mb-4 text-[#e6cf8b]">
              {f.paymentMethods}
            </strong>
            <ul className="flex flex-wrap items-center gap-2.5">
              {PAYMENT_LOGOS.map((item) => (
                <li
                  key={item.src}
                  className={`flex h-10 items-center justify-center rounded-lg px-3 py-1.5 shadow-xs border border-white/15 ${item.bg}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={96}
                    height={28}
                    className="h-6 w-auto max-w-[96px] object-contain"
                    unoptimized
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar (no external Organica social links) */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>© {new Date().getFullYear()} Moroccan Skin Care. All rights reserved.</p>
            <div className="flex gap-5">
              <Link href={`${prefix}/products/`} className="hover:text-white transition-colors">
                {f.links.products}
              </Link>
              <Link href={`${prefix}/private-label/`} className="hover:text-white transition-colors">
                {f.links.privateLabel}
              </Link>
              <Link href={`${prefix}/contact/`} className="hover:text-white transition-colors">
                {f.links.contact}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

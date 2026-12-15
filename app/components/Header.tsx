"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useOptionalLocale } from "@/providers/LocaleProvider";
const logoHorizontal = "/moroccan-skin-care-logo.svg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { locale, dict } = useOptionalLocale();
  const prefix = `/${locale}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: dict.header.nav.home, href: `${prefix}/` },
    { name: dict.header.nav.products, href: `${prefix}/products/` },
    { name: dict.header.nav.benefits, href: `${prefix}/benefits/` },
    { name: dict.header.nav.privateLabel, href: `${prefix}/private-label/` },
    { name: dict.header.nav.about, href: `${prefix}/about/` },
    { name: dict.header.nav.blog, href: `${prefix}/blog/` },
    { name: dict.header.nav.contact, href: `${prefix}/contact/` },
  ];

  return (
    <header
      dir="ltr"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "bg-[#0f384e]/95 backdrop-blur-md shadow-md border-b border-white/10"
          : "bg-[#0f384e] border-b border-white/10"
      }`}
    >
      <div className="relative flex items-center justify-between h-20 md:h-24">
        {/* Left: Cream Curved Logo Tab */}
        <div className="relative z-10 flex items-center h-full bg-[#faf8f3] pl-4 sm:pl-6 lg:pl-10 pr-10 md:pr-14">
          <Link href={`/${locale}/`} className="flex-shrink-0">
            <Image
              src={logoHorizontal}
              alt="Moroccan Skin Care - Premium natural skincare manufacturer and wholesale supplier"
              width={240}
              height={84}
              className="h-16 md:h-[84px] w-auto"
              priority
            />
          </Link>
          {/* Curved right edge with subtle gold accent */}
          <svg
            viewBox="0 0 48 84"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-10 h-full w-10 text-[#faf8f3]"
          >
            <path d="M0,0 L10,0 C24,0 32,84 48,84 L0,84 Z" fill="currentColor" />
            <path d="M10,0 C24,0 32,84 48,84" fill="none" stroke="#d8be74" strokeWidth="2" />
          </svg>
        </div>

        {/* Center + Right inside container */}
        <div className="flex flex-1 items-center justify-end lg:justify-between gap-4 pr-4 sm:pr-6 lg:pr-10 pl-8">
          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-[#e6cf8b] transition-colors duration-200 font-semibold text-[15px] tracking-wide whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center justify-end gap-3 flex-shrink-0">
            <LanguageSwitcher className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white [&_svg]:text-white/80" />
            <Link href={`/${locale}/contact/`}>
              <Button
                size="default"
                className="rounded-full bg-[#d8be74] hover:bg-[#e4cc88] text-[#0f384e] font-semibold px-5 shadow-xs"
              >
                {dict.home.hero.primaryCta}
                <ArrowRight className="ms-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white [&_svg]:text-white/80" />
            <button
              className="p-2 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden py-4 border-t border-white/15 animate-fade-up bg-[#0f384e]/98 backdrop-blur-xl px-4 shadow-lg">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-[#e6cf8b] transition-colors duration-200 font-semibold py-2 text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link href={`/${locale}/contact/`} onClick={() => setIsMenuOpen(false)}>
              <Button size="lg" className="mt-2 rounded-full w-full bg-[#d8be74] hover:bg-[#e4cc88] text-[#0f384e] font-semibold">
                {dict.home.hero.primaryCta}
                <ArrowRight className="ms-1.5 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;

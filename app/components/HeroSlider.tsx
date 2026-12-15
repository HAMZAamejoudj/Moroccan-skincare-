"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";

type HeroFact = { value: string; label: string };

type SlideContent = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: string;
  productHref: string;
};

const SLIDES_BY_LOCALE: Record<Locale, Omit<SlideContent, "eyebrow" | "title" | "description"> & {
  items: { eyebrow: string; title: string; description: string; image: string; imageAlt: string; badge: string; slug: string }[];
}> = {
  en: {
    image: "",
    imageAlt: "",
    badge: "",
    productHref: "",
    items: [
      {
        eyebrow: "MOROCCAN SKINCARE INGREDIENTS · WHOLESALE · PRIVATE LABEL",
        title: "Authentic Moroccan skincare ingredients for brands, spas and distributors",
        description:
          "We supply argan and prickly pear seed oils, beldi black soap, ghassoul clay, rose water and traditional Moroccan powders — in bulk for formulators and in finished, branded packaging for private label lines.",
        image: "/image/organic-argan-oil-jerrycan-5l.webp",
        imageAlt: "Pure Moroccan Argan Oil wholesale bottles",
        badge: "Cold-Pressed Argan Oil",
        slug: "organic-argan-oil",
      },
      {
        eyebrow: "TRADITIONAL HAMMAM · BULK & OEM",
        title: "Authentic Moroccan Black Soap (Savon Beldi) for spas & private label",
        description:
          "Traditional olive-paste black soap crafted for professional hammam exfoliation. Available pure or infused with argan, eucalyptus, rose, or aker fassi in bulk tubs and retail jars.",
        image: "/image/moroccan-black-soap-beldi-paste.webp",
        imageAlt: "Moroccan Black Soap Beldi paste",
        badge: "Hammam Beldi Soap",
        slug: "moroccan-black-soap",
      },
      {
        eyebrow: "ATLAS MINERAL CLAY · COSMETIC GRADE",
        title: "Natural Moroccan Ghassoul Clay mined in the Middle Atlas",
        description:
          "Fine stevensite mineral clay prized for deep-cleansing facial masks, scalp detox rituals, and hammam body wraps. Supplied sun-dried in bulk sacks or retail-ready jars.",
        image: "/image/moroccan-ghassoul-clay-powder.webp",
        imageAlt: "Moroccan Ghassoul Clay powder",
        badge: "Atlas Ghassoul Clay",
        slug: "moroccan-ghassoul-clay",
      },
      {
        eyebrow: "KELAAT M'GOUNA · STEAM DISTILLED",
        title: "Pure Damask Rose Water Hydrosol for skincare & formulation",
        description:
          "First-distillation Rosa damascena floral water harvested in Morocco's Valley of Roses. Ideal as a soothing facial mist, clay mask activator, or cosmetic water-phase base.",
        image: "/image/pure-natural-rose-water.webp",
        imageAlt: "Pure Natural Moroccan Rose Water spray bottle",
        badge: "Damask Rose Hydrosol",
        slug: "moroccan-rose-water",
      },
    ],
  },
  fr: {
    image: "",
    imageAlt: "",
    badge: "",
    productHref: "",
    items: [
      {
        eyebrow: "INGRÉDIENTS COSMÉTIQUES MAROCAINS · GROS · MARQUE BLANCHE",
        title: "Ingrédients cosmétiques marocains authentiques pour marques, spas et distributeurs",
        description:
          "Nous fournissons huiles d'argan et de figue de Barbarie, savon noir beldi, argile ghassoul, eau de rose et poudres marocaines traditionnelles — en vrac ou en marque blanche.",
        image: "/image/organic-argan-oil-jerrycan-5l.webp",
        imageAlt: "Huile d'Argan du Maroc en gros",
        badge: "Huile d'Argan Vierge",
        slug: "organic-argan-oil",
      },
      {
        eyebrow: "HAMMAM TRADITIONNEL · VRAC & OEM",
        title: "Savon Noir Beldi Marocain authentique pour spas et marques",
        description:
          "Pâte lavante traditionnelle à l'huile d'olive pour le gommage au hammam. Disponible nature ou enrichi à l'argan, eucalyptus ou aker fassi en seaux vrac et pots.",
        image: "/image/moroccan-black-soap-beldi-paste.webp",
        imageAlt: "Savon Noir Beldi du Maroc",
        badge: "Savon Noir Beldi",
        slug: "moroccan-black-soap",
      },
      {
        eyebrow: "ARGILE DU MOYEN ATLAS · GRADE COSMÉTIQUE",
        title: "Argile Ghassoul du Maroc naturelle et purifiante",
        description:
          "Argile minérale de stévensite idéale pour les masques visage, soins capillaires et enveloppements hammam. Livrée en sacs vrac ou pots prêts à vendre.",
        image: "/image/moroccan-ghassoul-clay-powder.webp",
        imageAlt: "Poudre d'argile Ghassoul du Maroc",
        badge: "Argile Ghassoul",
        slug: "moroccan-ghassoul-clay",
      },
      {
        eyebrow: "KELÂAT M'GOUNA · DISTILLATION VAPEUR",
        title: "Eau de Rose de Damas pure pour soins et formulations",
        description:
          "Hydrolat de première distillation récolté dans la Vallée des Roses. Parfait en brume tonique visage, activateur de masques ou base aqueuse cosmétique.",
        image: "/image/pure-natural-rose-water.webp",
        imageAlt: "Eau de Rose pure du Maroc",
        badge: "Hydrolat de Rose",
        slug: "moroccan-rose-water",
      },
    ],
  },
  ar: {
    image: "",
    imageAlt: "",
    badge: "",
    productHref: "",
    items: [
      {
        eyebrow: "مكونات تجميل مغربية · بيع بالجملة · علامة خاصة",
        title: "مكونات عناية مغربية أصيلة للعلامات التجارية والسبا والموزعين",
        description:
          "نوفر زيوت الأركان والتين الشوكي، الصابون البلدي، الغاسول، ماء الورد والمساحيق المغربية التقليدية — بالجملة للمصنعين وبعبوات جاهزة للعلامة الخاصة.",
        image: "/image/organic-argan-oil-jerrycan-5l.webp",
        imageAlt: "زيت الأركان المغربي بالجملة",
        badge: "زيت الأركان البكر",
        slug: "organic-argan-oil",
      },
      {
        eyebrow: "الحمام المغربي · جملة وعلامة خاصة",
        title: "الصابون البلدي المغربي الأصيل للسبا والعلامات التجارية",
        description:
          "صابون تقليدي من عجينة الزيتون للتقشير في الحمام المغربي. متوفر طبيعي أو بالأركان والأوكالبتوس والعكر الفاسي في عبوات الجملة أو التجزئة.",
        image: "/image/moroccan-black-soap-beldi-paste.webp",
        imageAlt: "الصابون البلدي المغربي",
        badge: "الصابون البلدي",
        slug: "moroccan-black-soap",
      },
      {
        eyebrow: "طين الأطلس المتوسط · درجة تجميلية",
        title: "طين الغاسول المغربي الطبيعي من جبال الأطلس",
        description:
          "طين معدني نقي مثالي لأقنعة الوجه وتنقية فروة الرأس وطقوس الحمام المغربي. متوفر في أكياس الجملة أو عبوات جاهزة للبيع.",
        image: "/image/moroccan-ghassoul-clay-powder.webp",
        imageAlt: "بودرة الغاسول المغربي",
        badge: "طين الغاسول",
        slug: "moroccan-ghassoul-clay",
      },
      {
        eyebrow: "قلعة مكونة · تقطير بالبخار",
        title: "ماء الورد الدمشقي النقي للعناية بالبشرة والتركيبات",
        description:
          "مقطر ورد طبيعي من واحات قلعة مكونة. مثالي كتونر للوجه أو لخلط أقنعة الغاسول أو كأساس مائي في مستحضرات التجميل.",
        image: "/image/pure-natural-rose-water.webp",
        imageAlt: "ماء الورد المغربي النقي",
        badge: "ماء الورد النقي",
        slug: "moroccan-rose-water",
      },
    ],
  },
  es: {
    image: "",
    imageAlt: "",
    badge: "",
    productHref: "",
    items: [
      {
        eyebrow: "INGREDIENTES COSMÉTICOS MARROQUÍES · MAYOREO · MARCA BLANCA",
        title: "Ingredientes marroquíes auténticos para marcas, spas y distribuidores",
        description:
          "Suministramos aceites de argán y semilla de higo chumbo, jabón negro beldi, arcilla ghassoul, agua de rosas y polvos tradicionales — a granel o en marca propia.",
        image: "/image/organic-argan-oil-jerrycan-5l.webp",
        imageAlt: "Aceite de Argán de Marruecos al por mayor",
        badge: "Aceite de Argán Puro",
        slug: "organic-argan-oil",
      },
      {
        eyebrow: "HAMMAM TRADICIONAL · GRANEL Y OEM",
        title: "Jabón Negro Marroquí (Beldi) auténtico para spas y marcas",
        description:
          "Jabón tradicional en pasta de oliva para exfoliación en hammam. Disponible puro o con argán, eucalipto o aker fassi a granel y en tarros OEM.",
        image: "/image/moroccan-black-soap-beldi-paste.webp",
        imageAlt: "Jabón Negro Beldi Marroquí",
        badge: "Jabón Negro Beldi",
        slug: "moroccan-black-soap",
      },
      {
        eyebrow: "ARCILLA DEL ATLAS · GRADO COSMÉTICO",
        title: "Arcilla Ghassoul Marroquí natural del Atlas Medio",
        description:
          "Arcilla mineral estevensita ideal para mascarillas faciales, rituales capilares y envolturas de hammam. Disponible en sacos a granel o envases OEM.",
        image: "/image/moroccan-ghassoul-clay-powder.webp",
        imageAlt: "Polvo de Arcilla Ghassoul Marroquí",
        badge: "Arcilla Ghassoul",
        slug: "moroccan-ghassoul-clay",
      },
      {
        eyebrow: "KELAAT M'GOUNA · DESTILACIÓN AL VAPOR",
        title: "Agua de Rosas de Damasco pura para cosmética y cuidado facial",
        description:
          "Hidrolato de primera destilación del Valle de las Rosas. Ideal como bruma facial calmante, activador de mascarillas o fase acuosa.",
        image: "/image/pure-natural-rose-water.webp",
        imageAlt: "Agua de Rosas Natural de Marruecos",
        badge: "Hidrolato de Rosas",
        slug: "moroccan-rose-water",
      },
    ],
  },
};

const FACT_ICON_PATHS = [
  "/assets/icons/ingredients.png",
  "/assets/icons/oil.png",
  "/assets/icons/packaging.png",
  "/assets/icons/certificate.png",
] as const;

export default function HeroSlider({
  locale,
  primaryCta,
  secondaryCta,
  facts,
}: {
  locale: Locale;
  primaryCta: string;
  secondaryCta: string;
  facts: HeroFact[];
}) {
  const slides = SLIDES_BY_LOCALE[locale].items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[active];
  const p = (path: string) => `/${locale}${path}`;

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#0f384e] via-[#154c69] to-[#1e6488] pb-20 pt-28 text-white md:pb-24 md:pt-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-narrow">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Slide Description */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#e6cf8b] transition-opacity duration-300">
              {current.eyebrow}
            </p>
            {active === 0 ? (
              <h1 className="mb-5 text-4xl font-bold leading-[1.1] text-white md:text-5xl">
                {current.title}
              </h1>
            ) : (
              <h2 className="mb-5 text-4xl font-bold leading-[1.1] text-white md:text-5xl">
                {current.title}
              </h2>
            )}
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/85">
              {current.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-[#f4efe4] text-[#0f384e] hover:bg-white">
                <Link href={p("/contact/")}>
                  {primaryCta}
                  <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href={p("/products/")}>{secondaryCta}</Link>
              </Button>
            </div>
          </div>

          {/* Right: 3D Perspective Card Stack */}
          <div className="lg:col-span-6">
            <div
              className="relative mx-auto h-[340px] w-full max-w-[440px] sm:h-[420px] md:h-[460px]"
              style={{ perspective: "1400px" }}
            >
              {slides.map((slide, idx) => {
                const offset = (idx - active + slides.length) % slides.length;
                const isFront = offset === 0;
                const isNext = offset === 1;
                const isBack = offset === 2;

                let transform = "translate3d(0, 0, -260px) scale(0.82) rotateY(12deg)";
                let zIndex = 10;
                let opacity = 0;

                if (isFront) {
                  transform = "translate3d(0, 0, 0) scale(1) rotateY(-5deg) rotateX(2deg)";
                  zIndex = 40;
                  opacity = 1;
                } else if (isNext) {
                  transform = "translate3d(38px, 14px, -110px) scale(0.92) rotateY(-12deg)";
                  zIndex = 30;
                  opacity = 0.75;
                } else if (isBack) {
                  transform = "translate3d(70px, 26px, -210px) scale(0.84) rotateY(-18deg)";
                  zIndex = 20;
                  opacity = 0.4;
                }

                return (
                  <button
                    key={slide.slug}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={slide.badge}
                    style={{
                      transform,
                      zIndex,
                      opacity,
                      transformStyle: "preserve-3d",
                    }}
                    className={`group absolute inset-0 overflow-hidden rounded-2xl border border-border/70 bg-card shadow-2xl transition-all duration-700 ease-out focus:outline-none ${
                      isFront ? "cursor-default ring-1 ring-primary/15" : "cursor-pointer hover:opacity-90"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      sizes="(max-width: 1024px) 90vw, 440px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-5 text-start">
                      <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground shadow-xs backdrop-blur-xs">
                        {slide.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-width 4-column Trust & MOQ Bar */}
        <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-4 sm:divide-x sm:divide-white/15 rtl:sm:divide-x-reverse">
          {facts.map((f, idx) => {
            const iconSrc = FACT_ICON_PATHS[idx % FACT_ICON_PATHS.length];
            return (
              <div key={f.label} className="flex items-center gap-3.5 sm:px-5 first:sm:ps-0 last:sm:pe-0">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#d8be74]/45 bg-white/5">
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 bg-[#d8be74]"
                    style={{
                      WebkitMaskImage: `url(${iconSrc})`,
                      maskImage: `url(${iconSrc})`,
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                    }}
                  />
                </span>
                <div className="min-w-0">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="whitespace-nowrap text-base font-bold text-white" dir="ltr">
                    {f.value}
                  </dd>
                  <dd className="mt-0.5 text-xs leading-snug text-white/75">{f.label}</dd>
                </div>
              </div>
            );
          })}
        </dl>

        {/* Centered Pagination Dots */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="tablist" aria-label="Hero slides">
          {slides.map((slide, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={slide.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={slide.badge}
                onClick={() => setActive(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isSelected
                    ? "w-8 bg-[#d8be74]"
                    : "w-2.5 bg-white/30 hover:bg-white/55"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Bottom gentle curve matching reference */}
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 w-full text-background md:h-12"
      >
        <path d="M0,0 Q720,48 1440,0 L1440,48 L0,48 Z" fill="currentColor" />
      </svg>
    </section>
  );
}

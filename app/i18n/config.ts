export const locales = ["en", "fr", "ar", "es"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
  es: "Español",
};

export const localeCountryCodes: Record<Locale, string> = {
  en: "GB",
  fr: "FR",
  ar: "MA",
  es: "ES",
};

/** BCP 47 tags used for hreflang, og:locale and schema inLanguage. */
export const localeOgMap: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ar: "ar_MA",
  es: "es_ES",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isLocale(segment) ? segment : defaultLocale;
}

/**
 * PRODUCTION GATE FOR UNVERIFIED BUSINESS CLAIMS
 * ------------------------------------------------
 * Claims that appeared on the site but have not been documented by the owner are hidden
 * until verified. Set a flag to `true` only after the supporting document is on file
 * (see BUSINESS-VERIFICATION.md). Nothing is deleted: the original text stays in the
 * data files and reappears when the flag is switched on.
 */
export const VERIFIED = {
  /** ECOCERT / COSMOS, USDA NOP, ISO 22716, ISO 22000/HACCP, Halal, ONSSA, CCPB, Oeko-Tex. */
  certifications: false,
  /** "20,000 litres per week" supply capacity. */
  productionCapacity: false,
  /** "Export Registered Facility" / FDA-type registration statements. */
  exportRegistration: false,
  /** Named customer testimonials (Aya R., Samir K., Ahmed T.). */
  testimonials: false,
  /** Card / transfer / PayPal-type payment logos shown in the footer. */
  paymentMethods: false,
  /** Carrier logos presented as "shipping partners" (FedEx, UPS, DHL, Aramex...). */
  shippingPartners: false,
} as const;

/** Product photos with certification logos printed on them (USDA, AB, CCPB, FDA seals). */
export const CERTIFICATION_BADGE_IMAGES = new Set<string>([
  "/image/organic-argan-oil-bulk-drums.webp",
  "/image/culinary-argan-oil-bulk.webp",
  "/image/organic-prickly-pear-seed-oil-elixir.webp",
  "/assets/service-organic.webp",
  "/image/bulk-argan-oil.jpg",
]);

/** Neutral wording shown instead of a certification list while certifications are unverified. */
export const DOCUMENTATION_STATEMENT = {
  en: "Batch COA and SDS; certification documents on request",
  fr: "COA et FDS par lot ; documents de certification sur demande",
  ar: "شهادة تحليل وصحيفة سلامة لكل دفعة؛ وثائق الشهادات عند الطلب",
  es: "COA y FDS por lote; documentos de certificación bajo petición",
} as const;

export function certificationText(raw: string | undefined, locale: keyof typeof DOCUMENTATION_STATEMENT): string {
  if (VERIFIED.certifications && raw) return raw;
  return DOCUMENTATION_STATEMENT[locale];
}

export function visibleImages(images: string[]): string[] {
  if (VERIFIED.certifications) return images;
  return images.filter((src) => !CERTIFICATION_BADGE_IMAGES.has(src));
}

type WithSpecs = { specs?: { certifications?: string } };
/**
 * Server-side copy of a product with unverified certification text replaced and badge
 * images removed, so the raw claims never reach the client payload or page source.
 */
export function sanitizeProduct<T extends { gallery?: string[] } & WithSpecs>(product: T): T {
  if (VERIFIED.certifications) return product;
  const copy = JSON.parse(JSON.stringify(product)) as T & Record<string, unknown>;
  if (copy.gallery) copy.gallery = visibleImages(copy.gallery);
  if (copy.specs?.certifications) copy.specs.certifications = DOCUMENTATION_STATEMENT.en;
  for (const loc of Object.keys(DOCUMENTATION_STATEMENT) as (keyof typeof DOCUMENTATION_STATEMENT)[]) {
    const content = copy[loc] as WithSpecs | undefined;
    if (content?.specs?.certifications) content.specs.certifications = DOCUMENTATION_STATEMENT[loc];
  }
  return copy;
}

import type { Metadata } from "next";
import { StaticRedirect, redirectMetadata } from "@/components/StaticRedirect";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

const dict = getDictionary(defaultLocale);
const target = `/${defaultLocale}/benefits/`;

export const metadata: Metadata = redirectMetadata(target, dict.benefitsPage.metadata);

export default function BenefitsRedirectPage() {
  return (
    <StaticRedirect
      href={target}
      title={dict.benefitsPage.metadata.title}
      description={dict.benefitsPage.metadata.description}
      heading={dict.benefitsPage.hero.title}
    />
  );
}

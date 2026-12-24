import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogCard } from "@/lib/catalog";

type Props = { card: CatalogCard; moqLabel: string; ctaLabel: string; priority?: boolean };

/** One consistent product card: square image, 2-line title, 3-line summary, MOQ, CTA pinned to the bottom. */
export default function ProductCard({ card, moqLabel, ctaLabel, priority }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50">
      <Link href={card.href} className="relative block aspect-square overflow-hidden bg-muted" tabIndex={-1} aria-hidden="true">
        <Image
          src={card.image}
          alt={card.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug text-foreground">
          <Link href={card.href} className="hover:text-primary">{card.name}</Link>
        </h3>
        <p className="mb-4 line-clamp-3 min-h-[4.1rem] text-sm leading-relaxed text-muted-foreground">{card.summary}</p>
        <p className="mb-4 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{moqLabel}</span> {card.moq}
        </p>
        <Link href={card.href} className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
          <span>{ctaLabel}</span>
          <span className="sr-only"> — {card.name}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

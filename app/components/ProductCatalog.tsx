"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { CatalogCard, CatalogGroup } from "@/lib/catalog";
import { useDictionary } from "@/providers/LocaleProvider";

type Filter = "all" | CatalogGroup;
const FILTERS: Filter[] = ["all", "oils", "hammam", "powders"];

const UI = {
  en: { heading: "Product catalogue", search: "Search products, INCI or botanical name", none: "No product matches your search.", cta: "View product", count: (n: number) => `${n} products` },
  fr: { heading: "Catalogue des produits", search: "Rechercher un produit, un INCI ou un nom botanique", none: "Aucun produit ne correspond à votre recherche.", cta: "Voir le produit", count: (n: number) => `${n} produits` },
  ar: { heading: "كتالوج المنتجات", search: "ابحث عن منتج أو اسم INCI أو اسم نباتي", none: "لا يوجد منتج يطابق بحثك.", cta: "عرض المنتج", count: (n: number) => `${n} منتجاً` },
  es: { heading: "Catálogo de productos", search: "Buscar producto, INCI o nombre botánico", none: "Ningún producto coincide con su búsqueda.", cta: "Ver producto", count: (n: number) => `${n} productos` },
} as const;

export default function ProductCatalog({ cards, locale }: { cards: CatalogCard[]; locale: keyof typeof UI }) {
  const dict = useDictionary();
  const labels = dict.featuredProducts.categories;
  const ui = UI[locale];
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => (filter === "all" || c.group === filter) && (!q || c.searchText.includes(q)));
  }, [cards, filter, query]);

  return (
    <div>
      <h2 className="sr-only">{ui.heading}</h2>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/60"
              }`}
            >
              {labels[f]}
              <span className="ms-1.5">({f === "all" ? cards.length : cards.filter((c) => c.group === f).length})</span>
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">{ui.search}</span>
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.search}
            className="h-10 w-full rounded-md border border-input bg-background ps-9 pe-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
      </div>

      <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">{ui.count(visible.length)}</p>

      {visible.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((card, i) => (
            <ProductCard key={card.slug} card={card} moqLabel={dict.featuredProducts.labels.moq} ctaLabel={ui.cta} priority={i < 4} />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-border p-10 text-center text-muted-foreground">{ui.none}</p>
      )}
    </div>
  );
}

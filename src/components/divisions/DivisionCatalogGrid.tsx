"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, RotateCcw, Search } from "lucide-react";
import { CdnImage } from "@/components/CdnImage";
import type { DivisionCategory } from "@/lib/divisions";
import { inquiryHref, productHref, type Product } from "@/lib/products";
import { cn } from "@/utils/cn";

interface DivisionCatalogGridProps {
  categories: readonly DivisionCategory[];
  products: readonly Product[];
}

export function DivisionCatalogGrid({
  categories,
  products,
}: DivisionCatalogGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const activeCategory = useMemo(
    () => categories.find((category) => category.id === selectedCategory),
    [categories, selectedCategory],
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (
        activeCategory &&
        !activeCategory.productSlugs.includes(product.slug)
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        product.title,
        product.summary,
        ...product.tags,
        ...product.specs.map((s) => `${s.label} ${s.value}`),
        ...product.applications,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, products, query]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Filter controls — mobile-first stacked, min 44px tap targets */}
      <div className="flex flex-col gap-5 border-b border-white/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter equipment by category">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors active:scale-[0.98]",
              selectedCategory === "all"
                ? "border-[#f97316] bg-[#f97316] text-white"
                : "border-white/20 text-white/75 hover:border-white/45 hover:text-white",
            )}
          >
            All ({products.length})
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              id={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "min-h-[44px] rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors active:scale-[0.98]",
                selectedCategory === category.id
                  ? "border-[#f97316] bg-[#f97316] text-white"
                  : "border-white/20 text-white/75 hover:border-white/45 hover:text-white",
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="w-full lg:w-72">
          <label
            htmlFor="division-search"
            className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-white/55"
          >
            Search equipment
          </label>
          <div className="relative">
            <Search
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45"
            />
            <input
              id="division-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. chiller, 180 °C, 1000 kg/h"
              className="min-h-[44px] w-full rounded-lg border border-white/20 bg-white/5 pl-10 pr-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#f97316] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {activeCategory && (
        <div className="border-l-2 border-[#f97316] pl-4">
          <p className="text-sm font-medium leading-relaxed text-white/80">
            {activeCategory.summary}
          </p>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="border border-white/15 bg-white/[0.03] p-8 text-left sm:p-10">
          <p className="font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-[#f97316]">
            No matching machinery
          </p>
          <h3 className="mt-2 text-xl font-black text-white">
            No equipment matched &ldquo;{query}&rdquo;.
          </h3>
          <p className="mt-2 max-w-lg text-sm font-light leading-relaxed text-white/65">
            Clear the keyword filter or switch back to all categories to inspect
            every machine line in this division.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-ink)] transition-transform hover:bg-[#f97316] hover:text-white active:scale-[0.98]"
          >
            <RotateCcw size={14} strokeWidth={2} />
            Reset filters
          </button>
        </div>
      ) : (
        /* Strict 2-column asymmetric split on md+, single column on mobile */
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProducts.map((product) => {
            const isPharma = product.division === "pharmaceutical";
            return (
              <article
                key={product.slug}
                className="flex flex-col border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] shadow-xl shadow-black/15"
              >
                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-12 sm:p-6">
                  <div
                    className={cn(
                      "relative flex aspect-square w-full items-center justify-center overflow-hidden border border-black/10 sm:col-span-5",
                      isPharma ? "bg-white p-3" : "bg-[#08131f]",
                    )}
                  >
                    {product.image ? (
                      <CdnImage
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className={isPharma ? "object-contain p-2" : "object-cover"}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
                        <span className="font-orbitron text-2xl font-black tracking-[0.18em] text-[color:var(--brand-blue)]">
                          {product.index}
                        </span>
                        <span className="font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                          {product.tags[0] ?? "Med/Pharma"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-4 sm:col-span-7">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-orbitron text-[11px] font-bold tracking-[0.2em] text-[color:var(--brand-blue)]/70">
                          {product.index}
                        </span>
                        {product.tags[0] && (
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#f97316]">
                            {product.tags[0]}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-lg font-black tracking-tight text-[color:var(--brand-ink)] sm:text-xl">
                        <Link
                          href={productHref(product.slug)}
                          className="transition-colors hover:text-[color:var(--brand-blue)]"
                        >
                          {product.title}
                        </Link>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[color:var(--brand-ink)]/75">
                        {product.summary}
                      </p>

                      {product.specs.length > 0 && (
                        <dl className="mt-4 divide-y divide-[color:var(--brand-blue)]/10 border-t border-[color:var(--brand-blue)]/10 pt-2">
                          {product.specs.slice(0, 3).map((spec) => (
                            <div
                              key={spec.label}
                              className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2 text-xs"
                            >
                              <dt className="font-medium text-[color:var(--brand-ink)]/55">
                                {spec.label}
                              </dt>
                              <dd className="font-bold text-[color:var(--brand-blue)]">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t border-black/5 pt-3">
                      <Link
                        href={productHref(product.slug)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
                      >
                        Full specs
                        <ArrowUpRight size={14} strokeWidth={2.2} />
                      </Link>
                      <Link
                        href={inquiryHref(product.slug)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-ink)]/70 transition-colors hover:text-[#f97316]"
                      >
                        Request quote
                        <ArrowRight size={13} strokeWidth={2.2} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

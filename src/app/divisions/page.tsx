import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { CdnImage } from "@/components/CdnImage";
import { DIVISIONS, divisionHref } from "@/lib/divisions";
import { getProducts } from "@/services/content";
import { productHref } from "@/lib/products";
import { breadcrumbSchema, divisionsOverviewSchema } from "@/lib/schema";
import { SECTORS } from "@/lib/industries";
import { cn } from "@/utils/cn";

export const revalidate = 300;

const TITLE =
  "Manufacturing Divisions: Plastic & Med/Pharma | Valnex Industries";
const DESCRIPTION =
  "Explore Valnex Industries' two core divisions: Plastic Division (8 auxiliary lines) and Med/Pharma Division (ETO sterilizers, chillers, dehumidifiers & sterilization consumables).";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/divisions" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/divisions",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function DivisionsOverviewPage() {
  const products = await getProducts();

  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd data={divisionsOverviewSchema(DIVISIONS)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Divisions", path: "/divisions" },
        ])}
      />
      <Navbar />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]"
        />

        {/* Mobile-first asymmetric hero — static vertical flow */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pt-28 pb-12 sm:px-6 md:pt-36 md:pb-16 lg:px-10 lg:pt-40">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="eyebrow text-white/45 transition-colors hover:text-[#f97316]"
                >
                  Home
                </Link>
                <span className="text-white/25">/</span>
                <span className="eyebrow text-[#f97316]">Divisions</span>
              </div>

              <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.02] tracking-tight text-white sm:text-4xl md:text-6xl">
                Two industrial divisions. One engineering standard.
              </h1>

              <p className="mt-5 max-w-[65ch] text-base font-normal leading-relaxed text-white sm:text-lg md:text-xl">
                Designed and manufactured in-house at our Ahmedabad plant across{" "}
                <strong className="font-semibold text-white">
                  Plastic Division
                </strong>{" "}
                and{" "}
                <strong className="font-semibold text-white">
                  Med/Pharma Division
                </strong>
                , supported in India and across the United Kingdom via{" "}
                <Link
                  href="/uk"
                  className="font-semibold text-[#f97316] underline decoration-[#f97316]/40 underline-offset-4 hover:decoration-[#f97316]"
                >
                  VALNEX LTD
                </Link>
                .
              </p>
            </div>

            <div className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <span className="eyebrow text-white/45">Quick navigation</span>
              <div className="mt-4 flex flex-col gap-3">
                {DIVISIONS.map((division) => (
                  <Link
                    key={division.slug}
                    href={divisionHref(division.slug)}
                    className="group inline-flex min-h-[44px] items-center justify-between border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-bold text-white transition-colors hover:border-[color:var(--brand-blue-bright)] hover:bg-[color:var(--brand-blue)]/20 hover:text-[#60a5fa]"
                  >
                    <span>
                      {division.index} &middot; {division.title}
                    </span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2.2}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2-Column Zig-Zag Division Showcase (no 3-col horizontal cards) */}
        <section className="relative mx-auto w-full max-w-[1280px] space-y-12 px-5 pb-20 sm:px-6 md:space-y-16 md:pb-28 lg:px-10">
          {DIVISIONS.map((division, idx) => {
            const featuredSlug = division.primaryProductSlugs[0];
            const featuredProduct = products.find((p) => p.slug === featuredSlug);
            const isFlipped = idx % 2 === 1;
            const isPharma = division.slug === "pharmaceutical";

            return (
              <article
                key={division.slug}
                className="rounded-none border border-[color:var(--brand-blue)]/10 bg-[#f8f9fa] shadow-2xl shadow-black/10"
              >
                <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
                  <div
                    className={cn(
                      "space-y-6 lg:col-span-7",
                      isFlipped && "lg:order-2",
                    )}
                  >
                    <div>
                      <span className="font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-[#f97316]">
                        {division.eyebrow}
                      </span>
                      <h2 className="mt-3 text-2xl font-black tracking-tight text-[color:var(--brand-ink)] sm:text-3xl md:text-4xl">
                        {division.title}
                      </h2>
                      <p className="mt-4 max-w-[62ch] text-base font-normal leading-relaxed text-[color:var(--brand-ink)] sm:text-lg md:text-xl">
                        {division.summary}
                      </p>
                    </div>

                    <dl className="grid grid-cols-1 gap-4 border-y border-[color:var(--brand-blue)]/10 py-5 sm:grid-cols-2">
                      {division.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-ink)]/60">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 text-sm font-bold text-[color:var(--brand-blue)]">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--brand-ink)]/60">
                        Categories &amp; systems
                      </span>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {division.categories.map((category) => (
                          <li key={category.id}>
                            <Link
                              href={`${divisionHref(division.slug)}#${category.id}`}
                              className="inline-flex min-h-[38px] items-center border border-[color:var(--brand-blue)]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[color:var(--brand-ink)] transition-colors hover:border-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/5 hover:text-[color:var(--brand-blue)]"
                            >
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={divisionHref(division.slug)}
                        className="group inline-flex min-h-[44px] items-center gap-2 rounded-none bg-[#f97316] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[color:var(--brand-blue)] active:scale-[0.98]"
                      >
                        Explore {division.shortLabel}
                        <ArrowRight
                          size={14}
                          strokeWidth={2.4}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                      {featuredProduct && featuredProduct.image && (
                        <Link
                          href={productHref(featuredProduct.slug)}
                          className="inline-flex min-h-[44px] items-center text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)] underline-offset-4 transition-colors hover:text-[color:var(--brand-blue-bright)] hover:underline"
                        >
                          View {featuredProduct.title}
                        </Link>
                      )}
                    </div>
                  </div>

                  {featuredProduct && featuredProduct.image && (
                    <div
                      className={cn(
                        "lg:col-span-5",
                        isFlipped && "lg:order-1",
                      )}
                    >
                      <div
                        className={cn(
                          "relative aspect-square w-full overflow-hidden border border-[color:var(--brand-blue)]/12",
                          isPharma ? "bg-white p-6" : "bg-[#08131f]",
                        )}
                      >
                        <CdnImage
                          src={featuredProduct.image}
                          alt={featuredProduct.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className={
                            isPharma ? "object-contain p-4" : "object-cover"
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* Cross-Division Sectors Ledger */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
          <div className="border-b border-white/10 pb-6">
            <span className="eyebrow text-[#f97316]">Cross-Division Reach</span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Industries served across both divisions
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {SECTORS.map((sector) => (
              <span
                key={sector.id}
                className="border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80"
              >
                {sector.name}
              </span>
            ))}
          </div>
        </section>

        <CtaBand />
      </main>

      <SiteFooter />
    </div>
  );
}

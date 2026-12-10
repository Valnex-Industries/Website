import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { CdnImage } from "@/components/CdnImage";
import { ModelTables } from "@/components/ModelTables";
import { DivisionCatalogGrid } from "@/components/divisions/DivisionCatalogGrid";
import { EtoCycleDiagram } from "@/components/divisions/EtoCycleDiagram";
import {
  DIVISION_SLUGS,
  ETO_FEATURES,
  ETO_REGULATED_FIELDS,
  divisionHref,
  getDivision,
} from "@/lib/divisions";
import { getModelTables } from "@/lib/product-models";
import { getProducts } from "@/services/content";
import { inquiryHref, productHref, type Product } from "@/lib/products";
import { breadcrumbSchema, divisionSchema } from "@/lib/schema";

export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return DIVISION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = getDivision(slug);
  if (!division) return {};

  const path = divisionHref(division.slug);
  return {
    title: { absolute: division.seoTitle },
    description: division.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: division.seoTitle,
      description: division.seoDescription,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: division.seoTitle,
      description: division.seoDescription,
    },
  };
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = getDivision(slug);
  if (!division) notFound();

  const allProducts = await getProducts();
  const bySlug = new Map(allProducts.map((p) => [p.slug, p]));

  const primaryProducts = division.primaryProductSlugs
    .map((s) => bySlug.get(s))
    .filter((p): p is Product => Boolean(p));

  const crossDivisionProducts = division.crossDivisionProductSlugs
    .map((s) => bySlug.get(s))
    .filter((p): p is Product => Boolean(p));

  const divisionProducts = [...primaryProducts, ...crossDivisionProducts];

  const verticalTables =
    division.slug === "pharmaceutical"
      ? getModelTables("eto-sterilizer-vertical")
      : [];
  const horizontalTables =
    division.slug === "pharmaceutical"
      ? getModelTables("eto-sterilizer-horizontal")
      : [];
  const etoUnits =
    division.slug === "pharmaceutical"
      ? primaryProducts.filter((p) => p.slug.startsWith("eto-sterilizer-"))
      : [];

  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd data={divisionSchema(division, divisionProducts)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Divisions", path: "/divisions" },
          { name: division.title, path: divisionHref(division.slug) },
        ])}
      />
      <Navbar />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]"
        />

        {/* Mobile-first asymmetric hero — static flow, zero scroll-pinning */}
        <section className="relative mx-auto flex w-full max-w-[1280px] items-center px-5 pt-28 pb-16 sm:px-6 md:pt-36 md:pb-24 lg:min-h-[calc(100svh-1.5rem)] lg:px-10 lg:py-32">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/"
                  className="eyebrow text-white/45 transition-colors hover:text-[#f97316]"
                >
                  Home
                </Link>
                <span className="text-white/25">/</span>
                <Link
                  href="/divisions"
                  className="eyebrow text-white/45 transition-colors hover:text-[#f97316]"
                >
                  Divisions
                </Link>
                <span className="text-white/25">/</span>
                <span className="eyebrow text-[#f97316]">
                  {division.shortLabel}
                </span>
              </div>

              <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.02] tracking-tight text-white sm:text-4xl md:text-6xl">
                {division.title}
              </h1>

              <p className="mt-5 max-w-[65ch] text-base font-normal leading-relaxed text-white sm:text-lg md:text-xl">
                {division.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/inquiry"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Request Division Quote
                  <ArrowRight
                    size={14}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/uk"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  UK Support · VALNEX LTD
                </Link>
              </div>
            </div>

            {/* Key Range Sheet */}
            <div className="lg:col-span-5">
              <div className="border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] shadow-2xl shadow-black/20">
                <div className="p-6 sm:p-8">
                  <span className="eyebrow text-[color:var(--brand-blue)]">
                    Division Snapshot
                  </span>
                  <dl className="mt-4 divide-y divide-[color:var(--brand-blue)]/10">
                    {division.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex flex-col gap-1 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                          {metric.label}
                        </dt>
                        <dd className="text-sm font-bold text-[color:var(--brand-blue)] sm:text-right">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {division.slug === "plastic" ? (
          <>
            {/* Plastic Division: Interactive Category Filter + Machine Directory */}
            <section className="relative mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-28 lg:px-10">
              <DivisionCatalogGrid
                categories={division.categories}
                products={primaryProducts}
              />
            </section>

            {/* Plastic Processing Workflows */}
            <section
              id="processes"
              className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10"
            >
              <div className="border-b border-white/10 pb-6">
                <span className="eyebrow text-[#f97316]">
                  Plastic Processing Workflows
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Built around moulding, extrusion, and recycling lines
                </h2>
              </div>

              <div className="divide-y divide-white/10">
                {division.processes.map((process, i) => (
                  <div
                    key={process.id}
                    className="grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    <div className="lg:col-span-4">
                      <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-white/35">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-xl font-black text-white">
                        {process.name}
                      </h3>
                    </div>
                    <p className="text-sm font-normal leading-relaxed text-white lg:col-span-4">
                      {process.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
                      {process.productSlugs.map((prodSlug) => {
                        const p = bySlug.get(prodSlug);
                        if (!p) return null;
                        return (
                          <Link
                            key={prodSlug}
                            href={productHref(p.slug)}
                            className="inline-flex min-h-[38px] items-center border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-[#f97316] hover:text-[#f97316]"
                          >
                            {p.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Plastic Division Sizing Quick-Reference Table */}
            <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
              <div className="border-b border-white/10 pb-6">
                <span className="eyebrow text-white/45">
                  Quick Reference
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Plastic Division capacity overview
                </h2>
              </div>

              <div className="mt-8 border border-[color:var(--brand-blue)]/15 bg-white shadow-2xl shadow-black/15">
                <div className="overflow-x-auto overscroll-x-contain">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[color:var(--brand-blue)]/15 bg-[#f8f9fa]">
                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)]">
                          Equipment Line
                        </th>
                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)]">
                          Models
                        </th>
                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)]">
                          Key Range
                        </th>
                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)]">
                          Specifications
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[color:var(--brand-ink)]/10">
                      {primaryProducts.map((product) => {
                        const modelSpec = product.specs[0]?.value ?? "See datasheet";
                        const rangeSpec = product.specs[1]?.value ?? product.summary;
                        return (
                          <tr key={product.slug}>
                            <th
                              scope="row"
                              className="whitespace-nowrap px-4 py-3.5 font-bold text-[color:var(--brand-ink)]"
                            >
                              {product.title}
                            </th>
                            <td className="whitespace-nowrap px-4 py-3.5 text-xs font-medium text-[color:var(--brand-ink)]/75">
                              {modelSpec}
                            </td>
                            <td className="px-4 py-3.5 text-xs font-medium text-[color:var(--brand-ink)]/75">
                              {rangeSpec}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5">
                              <Link
                                href={productHref(product.slug)}
                                className="inline-flex items-center gap-1 text-xs font-bold text-[color:var(--brand-blue)] hover:text-[#f97316]"
                              >
                                View specs
                                <ArrowUpRight size={13} strokeWidth={2.2} />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-2 text-xs font-light text-white/40 md:hidden">
                Swipe the table sideways to view all columns.
              </p>
            </section>
          </>
        ) : (
          <>
            {/* Med/Pharma Division: Categorized Equipment, Utilities & Consumables */}
            <section className="relative mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-24 lg:px-10">
              <DivisionCatalogGrid
                categories={division.categories}
                products={divisionProducts}
              />
            </section>

            {/* Med/Pharma Division: Vertical vs. Horizontal ETO Comparison */}
            <section
              id="eto-sterilization"
              className="relative mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-28 lg:px-10"
            >
              <div className="border-b border-white/10 pb-6">
                <span className="eyebrow text-[#f97316]">
                  Ethylene Oxide (ETO) Gas Sterilizers
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Vertical &amp; Horizontal ETO configurations
                </h2>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                {etoUnits.map((product) => (
                  <article
                    key={product.slug}
                    className="flex flex-col border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] shadow-2xl shadow-black/20"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/10 bg-white">
                      <CdnImage
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-contain p-6"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
                      <div>
                        <span className="font-orbitron text-[11px] font-bold tracking-[0.2em] text-[#f97316]">
                          {product.index} &middot; {product.tags.join(" · ")}
                        </span>
                        <h3 className="mt-2 text-2xl font-black tracking-tight text-[color:var(--brand-ink)]">
                          {product.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[color:var(--brand-ink)]/75">
                          {product.description}
                        </p>

                        <dl className="mt-5 divide-y divide-[color:var(--brand-blue)]/10 border-t border-[color:var(--brand-blue)]/10">
                          {product.specs.slice(0, 5).map((spec) => (
                            <div
                              key={spec.label}
                              className="flex flex-col gap-0.5 py-2.5 text-xs sm:flex-row sm:items-baseline sm:justify-between"
                            >
                              <dt className="font-medium text-[color:var(--brand-ink)]/60">
                                {spec.label}
                              </dt>
                              <dd className="font-bold text-[color:var(--brand-blue)] sm:text-right">
                                {spec.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 border-t border-black/5 pt-4">
                        <Link
                          href={productHref(product.slug)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[color:var(--brand-ink)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[color:var(--brand-blue)] active:scale-[0.98]"
                        >
                          Full datasheet
                          <ArrowUpRight size={14} strokeWidth={2.2} />
                        </Link>
                        <Link
                          href={inquiryHref(product.slug)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f97316]"
                        >
                          Request quote
                          <ArrowRight size={14} strokeWidth={2.2} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {(verticalTables.length > 0 || horizontalTables.length > 0) && (
                <div className="mt-14 space-y-12">
                  {verticalTables.length > 0 && (
                    <ModelTables tables={verticalTables} />
                  )}
                  {horizontalTables.length > 0 && (
                    <ModelTables tables={horizontalTables} />
                  )}
                </div>
              )}
            </section>

            {/* Interactive 6-Stage ETO Cycle + Warm/Cold Toggle */}
            <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
              <div className="mb-8 border-b border-white/10 pb-6">
                <span className="eyebrow text-[#f97316]">
                  Sterilization Process
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  6-stage Ethylene Oxide cycle
                </h2>
              </div>
              <EtoCycleDiagram />
            </section>

            {/* 5 Core Engineering Features & 7 Regulated Fields */}
            <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <span className="eyebrow text-[#f97316]">
                    Shared Engineering Features
                  </span>
                  <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                    Built-in safety, traceability, and vacuum control
                  </h2>
                  <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {ETO_FEATURES.map((feature, i) => (
                      <div
                        key={feature.title}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="font-bold text-white sm:col-span-5">
                          <span className="font-orbitron mr-2 text-xs text-[#f97316]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {feature.title}
                        </dt>
                        <dd className="text-sm font-light leading-relaxed text-white/75 sm:col-span-7">
                          {feature.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="lg:col-span-5">
                  <div className="border border-white/15 bg-white/[0.03] p-6 sm:p-8">
                    <span className="eyebrow text-white/45">
                      Target Regulated Fields
                    </span>
                    <h3 className="mt-3 text-xl font-black text-white">
                      Industries served by Valnex ETO systems
                    </h3>
                    <ul className="mt-5 divide-y divide-white/10">
                      {ETO_REGULATED_FIELDS.map((field) => (
                        <li
                          key={field}
                          className="flex items-center gap-3 py-3 text-sm font-medium text-white/80"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 bg-[#f97316]"
                          />
                          {field}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Cross-Division Pharma & Biotech Utilities */}
            <section
              id="cleanroom-utilities"
              className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10"
            >
              <div className="border-b border-white/10 pb-6">
                <span className="eyebrow text-[#f97316]">
                  Cross-Division Cleanroom &amp; Process Control
                </span>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Med/Pharma utilities &amp; workflows
                </h2>
                <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-white sm:text-lg">
                  Alongside ETO sterilization and consumables, Med/Pharma facilities
                  deploy our SS 304 dehumidifiers for moisture-sensitive
                  powders, tablets, and capsules, and our chillers for process
                  water cooling.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {crossDivisionProducts.map((product) => (
                  <Link
                    key={product.slug}
                    href={productHref(product.slug)}
                    className="group flex flex-col justify-between border border-white/15 bg-white/[0.04] p-6 transition-colors hover:border-[#f97316]/60"
                  >
                    <div>
                      <span className="font-orbitron text-[11px] font-bold tracking-[0.2em] text-[#f97316]">
                        {product.index} &middot; Shared Utility
                      </span>
                      <h3 className="mt-2 text-xl font-black text-white transition-colors group-hover:text-[#f97316]">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-sm font-normal leading-relaxed text-white">
                        {product.summary}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white group-hover:text-[#f97316]">
                      View machine specs
                      <ArrowUpRight size={14} strokeWidth={2.2} />
                    </span>
                  </Link>
                ))}
              </div>

              {/* Application Verticals */}
              <div className="mt-12 divide-y divide-white/10 border-t border-white/10">
                {division.processes.map((app, i) => (
                  <div
                    key={app.id}
                    className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-center lg:gap-8"
                  >
                    <h3 className="text-lg font-black text-white lg:col-span-4">
                      <span className="font-orbitron mr-2 text-xs text-[#f97316]">
                        0{i + 1}
                      </span>
                      {app.name}
                    </h3>
                    <p className="text-xs font-normal leading-relaxed text-white md:text-sm lg:col-span-5">
                      {app.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                      {app.productSlugs.map((prodSlug) => {
                        const p = bySlug.get(prodSlug);
                        if (!p) return null;
                        return (
                          <Link
                            key={prodSlug}
                            href={productHref(p.slug)}
                            className="inline-flex min-h-[36px] items-center border border-white/15 bg-white/[0.04] px-2.5 py-1 text-xs font-semibold text-white/85 hover:border-[#f97316] hover:text-[#f97316]"
                          >
                            {p.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <CtaBand />
      </main>

      <SiteFooter />
    </div>
  );
}

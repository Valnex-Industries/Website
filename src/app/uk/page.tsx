import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, MapPin, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { CdnImage } from "@/components/CdnImage";
import { DIVISIONS, divisionHref } from "@/lib/divisions";
import { getProducts } from "@/services/content";
import { productHref, ukInquiryHref } from "@/lib/products";
import { breadcrumbSchema, ukGroupSchema } from "@/lib/schema";
import { GROUP_ENTITIES } from "@/lib/site";

export const revalidate = 300;

const TITLE =
  "Valnex UK Group · VALNEX LTD, Harrow, England | Valnex Industries Private Limited";
const DESCRIPTION =
  "VALNEX LTD (Company No. 15764515, Harrow, England) is the Valnex UK group company providing industrial machinery installation, equipment repair, and electrical installation across the UK.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/uk" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/uk",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function UkGroupPage() {
  const { india, uk } = GROUP_ENTITIES;
  const products = await getProducts();
  const plasticProducts = products.filter((p) => p.division !== "pharmaceutical");
  const pharmaProducts = products.filter((p) => p.division === "pharmaceutical");

  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd data={ukGroupSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Valnex UK Group", path: "/uk" },
        ])}
      />
      <Navbar />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]"
        />

        {/* Section 01: Mobile-First Asymmetric Split Hero (static vertical scroll) */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pt-28 pb-14 sm:px-6 md:pt-36 md:pb-20 lg:px-10 lg:pt-40">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/"
                  className="eyebrow text-white/45 transition-colors hover:text-[#f97316]"
                >
                  Home
                </Link>
                <span className="text-white/25">/</span>
                <span className="eyebrow text-[#f97316]">
                  Valnex Group &middot; United Kingdom
                </span>
              </div>

              <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.02] tracking-tight text-white sm:text-4xl md:text-6xl">
                Engineering support across the United Kingdom.
              </h1>

              <p className="mt-5 max-w-[65ch] text-[15px] font-light leading-relaxed text-white/75 sm:text-base md:text-lg">
                Valnex Industries designs and builds industrial chillers,
                plastics auxiliary machinery, and pharmaceutical ETO sterilizers
                in Ahmedabad, India. In the United Kingdom, our group company{" "}
                <strong className="font-semibold text-white">
                  {uk.legalName}
                </strong>{" "}
                ({uk.registeredOffice.locality}, {uk.registeredOffice.region})
                supports customers with installation of industrial machinery and
                equipment, equipment repair, and electrical installation.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={ukInquiryHref()}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f97316] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Request UK Service / Quote
                  <ArrowRight
                    size={14}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <a
                  href="#particulars"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50 hover:bg-white/10"
                >
                  Corporate Particulars
                </a>
              </div>
            </div>

            {/* Right column: Optional London editorial frame + Verified UK Fact Sheet */}
            <div className="space-y-5 lg:col-span-5">
              {uk.media.src && (
                <figure className="overflow-hidden border border-white/15 bg-[#071636]">
                  <div className="relative aspect-[16/10] w-full">
                    <CdnImage
                      src={uk.media.src}
                      alt={uk.media.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-[#02102e]/70 via-transparent to-transparent"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-2.5 text-xs font-medium text-white/75">
                    {uk.media.caption}
                  </figcaption>
                </figure>
              )}

              <div className="border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] shadow-2xl shadow-black/20">
                <div aria-hidden="true" className="h-1 bg-[#f97316]" />
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-[color:var(--brand-blue)]">
                      Verified UK Entity
                    </span>
                    <Globe
                      size={16}
                      strokeWidth={1.75}
                      className="text-[#f97316]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="mt-2 font-orbitron text-xl font-black tracking-tight text-[color:var(--brand-ink)]">
                    {uk.legalName}
                  </h2>

                  <dl className="mt-5 divide-y divide-[color:var(--brand-blue)]/10 border-t border-[color:var(--brand-blue)]/10">
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                      <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                        Jurisdiction
                      </dt>
                      <dd className="text-sm font-bold text-[color:var(--brand-ink)] sm:text-right">
                        {uk.registration.jurisdiction}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                      <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                        Company Number
                      </dt>
                      <dd className="font-orbitron text-sm font-bold text-[color:var(--brand-blue)] sm:text-right">
                        {uk.registration.companyNumber} &middot; {uk.registration.jurisdiction}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                      <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                        Company Type
                      </dt>
                      <dd className="text-sm font-bold text-[color:var(--brand-ink)] sm:text-right">
                        {uk.registration.companyType}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                      <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                        Incorporated
                      </dt>
                      <dd className="text-sm font-bold text-[color:var(--brand-ink)] sm:text-right">
                        {uk.registration.incorporated}
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 pt-3">
                      <dt className="text-xs font-medium text-[color:var(--brand-ink)]/60">
                        Registered Office
                      </dt>
                      <dd className="text-sm font-semibold leading-relaxed text-[color:var(--brand-ink)]">
                        <a
                          href={uk.registeredOffice.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[#f97316]"
                        >
                          {uk.registeredOffice.full}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: India & UK Dual-Operations Architecture (2-Column Zig-Zag) */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
          <div className="border-b border-white/10 pb-6">
            <span className="eyebrow text-[#f97316]">Dual-Region Group</span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Built in India. Commissioned and serviced in the UK.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="flex flex-col justify-between border border-white/15 bg-white/[0.03] p-6 sm:p-8">
              <div>
                <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#f97316]">
                  01 &middot; INDIA: DESIGN &amp; MANUFACTURING
                </span>
                <h3 className="mt-3 text-xl font-black text-white">
                  {india.legalName}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white/75">
                  {india.summary}
                </p>
                <p className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-white/60">
                  <MapPin
                    size={15}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-[#f97316]"
                  />
                  <a
                    href={india.registeredOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#f97316]"
                  >
                    {india.registeredOffice.full}
                  </a>
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white/85 hover:text-[#f97316]"
                >
                  Ahmedabad Manufacturing Story
                  <ArrowUpRight size={14} strokeWidth={2.2} />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <div>
                <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#f97316]">
                  02 &middot; UNITED KINGDOM: INSTALLATION &amp; SERVICE
                </span>
                <h3 className="mt-3 text-xl font-black text-white">
                  {uk.legalName}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-white/75">
                  {uk.summary}
                </p>
                <p className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-white/60">
                  <MapPin
                    size={15}
                    strokeWidth={1.75}
                    className="mt-0.5 shrink-0 text-[#f97316]"
                  />
                  <a
                    href={uk.registeredOffice.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#f97316]"
                  >
                    {uk.registeredOffice.full}
                  </a>
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href={ukInquiryHref()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f97316] hover:text-orange-400"
                >
                  Schedule UK Installation or Service
                  <ArrowRight size={14} strokeWidth={2.2} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* Section 03: UK Services & Technical Scope */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
          <div className="border-b border-white/10 pb-6">
            <span className="eyebrow text-[#f97316]">UK Service Scope</span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              What {uk.legalName} delivers on site
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-b border-white/10">
            {uk.services.map((service, i) => (
              <div
                key={service}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#f97316] sm:col-span-2">
                  0{i + 1}
                </span>
                <h3 className="text-lg font-black text-white sm:col-span-6 sm:text-xl">
                  {service}
                </h3>
                <div className="sm:col-span-4 sm:text-right">
                  <Link
                    href={ukInquiryHref()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white/75 transition-colors hover:text-[#f97316]"
                  >
                    Inquire for UK support
                    <ArrowRight size={13} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: Corporate Registration & Listing Ledger */}
        <section
          id="particulars"
          className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10"
        >
          <div className="border-b border-white/10 pb-6">
            <span className="eyebrow text-white/45">
              Corporate Particulars
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Registration &amp; UK group record
            </h2>
          </div>

          <dl className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/10 md:grid-cols-2 md:divide-y-0">
            <div className="border-b border-white/10 py-5 md:pr-8">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                Legal Entity
              </dt>
              <dd className="mt-1.5 text-base font-bold text-white">
                {uk.legalName}
              </dd>
            </div>
            <div className="border-b border-white/10 py-5 md:pl-8">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                Companies House Number
              </dt>
              <dd className="mt-1.5 font-orbitron text-base font-bold text-[#f97316]">
                {uk.registration.companyNumber} &middot; {uk.registration.jurisdiction}
              </dd>
            </div>
            <div className="border-b border-white/10 py-5 md:pr-8">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                Entity Type &amp; Incorporation
              </dt>
              <dd className="mt-1.5 text-base font-bold text-white">
                {uk.registration.companyType} &middot; Incorporated{" "}
                {uk.registration.incorporated}
              </dd>
            </div>
            <div className="border-b border-white/10 py-5 md:pl-8">
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                Registered Office
              </dt>
              <dd className="mt-1.5 text-base font-bold text-white">
                <a
                  href={uk.registeredOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#f97316]"
                >
                  {uk.registeredOffice.full}
                </a>
              </dd>
            </div>

            {uk.listing.exchange && uk.listing.ticker && (
              <div className="border-b border-white/10 py-5 md:pr-8">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                  UK Market Listing
                </dt>
                <dd className="mt-1.5 flex items-center gap-2 text-base font-bold text-white">
                  <ShieldCheck size={16} className="text-[#f97316]" />
                  {uk.listing.exchange}: {uk.listing.ticker}
                  {uk.listing.isin ? ` (ISIN: ${uk.listing.isin})` : ""}
                </dd>
              </div>
            )}

            {uk.registration.registryUrl && (
              <div className="border-b border-white/10 py-5 md:pl-8">
                <dt className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                  Public Registry Record
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={uk.registration.registryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#f97316] hover:underline"
                  >
                    View official UK record
                    <ArrowUpRight size={14} />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </section>

        {/* Section 05: Equipment Supported in the UK */}
        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10">
          <div className="border-b border-white/10 pb-6">
            <span className="eyebrow text-[#f97316]">
              Valnex Machines We Install &amp; Service
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Supported equipment across Plastic &amp; Pharmaceutical divisions
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DIVISIONS.map((division) => {
              const items =
                division.slug === "plastic" ? plasticProducts : pharmaProducts;
              return (
                <div
                  key={division.slug}
                  className="border border-white/15 bg-white/[0.03] p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <h3 className="text-lg font-black text-white">
                      {division.title}
                    </h3>
                    <Link
                      href={divisionHref(division.slug)}
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#f97316] hover:text-orange-400"
                    >
                      Open division
                    </Link>
                  </div>

                  <ul className="mt-4 divide-y divide-white/10">
                    {items.map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={productHref(product.slug)}
                          className="group flex min-h-[44px] items-center justify-between gap-4 py-2.5 text-sm font-medium text-white/80 transition-colors hover:text-[#f97316]"
                        >
                          <span>{product.title}</span>
                          <ArrowUpRight
                            size={14}
                            strokeWidth={2}
                            className="shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-[#f97316]"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <CtaBand />
      </main>

      <SiteFooter />
    </div>
  );
}

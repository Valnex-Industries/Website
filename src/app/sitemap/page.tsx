import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { CatalogDownloadTrigger } from "@/components/CatalogDownloadModal";
import { productHref } from "@/lib/products";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE_NAME } from "@/lib/site";
import { getProducts } from "@/services/content";

export const revalidate = 300;

const TITLE = `Sitemap | ${SITE_NAME}`;
const DESCRIPTION =
  `Complete directory of pages, industrial machinery lines, legal notices, and crawler indexes on ${SITE_NAME}.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/sitemap" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/sitemap",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const CORE_PAGES = [
  {
    label: "Home",
    href: "/",
    note: "Company overview, interactive product showcase, engineering strengths, and industries served.",
  },
  {
    label: "Manufacturing Divisions",
    href: "/divisions",
    note: "Overview of Valnex Plastic Division and Med/Pharma Division.",
  },
  {
    label: "Plastic Division",
    href: "/divisions/plastic",
    note: "Chillers, mould temperature controllers, dryers, loaders, feeders, granulators, and laser markers.",
  },
  {
    label: "Med/Pharma Division",
    href: "/divisions/pharmaceutical",
    note: "Vertical & Horizontal ETO gas sterilizers (55–250 L), process chillers, dehumidifiers, ETO cartridges, self-sealing pouches, and packing rolls.",
  },
  {
    label: "Valnex UK Group · VALNEX LTD",
    href: "/uk",
    note: "UK group registration (Co. No. 15764515, Harrow), installation, repair, and electrical engineering.",
  },
  {
    label: `About ${SITE_NAME}`,
    href: "/about",
    note: "Manufacturing plant in Ahmedabad since 2021, team, capabilities, and FAQ.",
  },
  {
    label: "Request a Quote / Inquiry",
    href: "/inquiry",
    note: "Direct technical inquiry form for equipment specs and custom sizing.",
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
    note: "Transparent summary of cookieless analytics, form data handling, and privacy commitments.",
  },
  {
    label: "Terms of Use",
    href: "/terms-of-use",
    note: "Terms covering website access, reference specifications, and intellectual property.",
  },
];

const CRAWLER_RESOURCES = [
  {
    label: "XML Sitemap",
    href: "/sitemap.xml",
    note: "Machine-readable sitemap for search engines.",
  },
  {
    label: "Robots Directives",
    href: "/robots.txt",
    note: "Crawler and assistant access rules.",
  },
  {
    label: "LLMs Index (llms.txt)",
    href: "/llms.txt",
    note: "Concise Markdown index of products and pages for AI assistants.",
  },
  {
    label: "Full Catalogue Text (llms-full.txt)",
    href: "/llms-full.txt",
    note: "Complete specifications and model tables in plain Markdown.",
  },
];

export default async function SitemapPage() {
  const products = await getProducts();

  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Sitemap", path: "/sitemap" },
        ])}
      />
      <Navbar />

      <main className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.07]"
        />

        <section className="relative mx-auto w-full max-w-[1280px] px-5 pt-28 pb-12 sm:px-6 md:pt-36 md:pb-16 lg:px-10 lg:pt-44">
          <Reveal>
            <span className="eyebrow text-white/45">Site Directory</span>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,6.5vw,4rem)] font-black leading-[1.02] tracking-tight text-white">
              Sitemap.
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] font-light leading-relaxed text-white sm:text-base md:text-lg">
              Every page, machine specification line, downloadable portfolio,
              and machine-readable index published by {SITE_NAME}.
            </p>
          </Reveal>
        </section>

        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10 lg:pb-32">
          <div className="grid gap-12 border-t border-white/15 pt-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <h2 className="font-orbitron text-xs font-bold tracking-[0.22em] text-[#f97316] uppercase">
                Core Pages
              </h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {CORE_PAGES.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors"
                    >
                      <div>
                        <span className="text-base font-bold text-white transition-colors group-hover:text-[#f97316]">
                          {page.label}
                        </span>
                        <p className="mt-1 text-xs font-light leading-relaxed text-white/90">
                          {page.note}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f97316]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-6">
              <h2 className="font-orbitron text-xs font-bold tracking-[0.22em] text-[#f97316] uppercase">
                Equipment &amp; Product Lines
              </h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={productHref(product.slug)}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors"
                    >
                      <div>
                        <span className="text-base font-bold text-white transition-colors group-hover:text-[#f97316]">
                          {product.title}
                        </span>
                        <p className="mt-1 text-xs font-light leading-relaxed text-white/90">
                          {product.summary}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f97316]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <h2 className="font-orbitron text-xs font-bold tracking-[0.22em] text-[#f97316] uppercase">
                Catalog &amp; Downloads
              </h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                <li>
                  <CatalogDownloadTrigger className="group flex items-start justify-between gap-4 py-4 transition-colors">
                    <div>
                      <span className="text-base font-bold text-white transition-colors group-hover:text-[#f97316]">
                        Download Portfolio (PDF)
                      </span>
                      <p className="mt-1 text-xs font-light leading-relaxed text-white/90">
                        Complete {SITE_NAME} product showcase and machinery
                        portfolio catalog.
                      </p>
                    </div>
                    <Download
                      size={16}
                      className="mt-1 shrink-0 text-white/40 transition-transform group-hover:translate-y-0.5 group-hover:text-[#f97316]"
                    />
                  </CatalogDownloadTrigger>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.14} className="lg:col-span-6">
              <h2 className="font-orbitron text-xs font-bold tracking-[0.22em] text-[#f97316] uppercase">
                Search &amp; Crawler Endpoints
              </h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {CRAWLER_RESOURCES.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group flex items-start justify-between gap-4 py-4 transition-colors"
                    >
                      <div>
                        <span className="text-base font-bold text-white transition-colors group-hover:text-[#f97316]">
                          {item.label}
                        </span>
                        <p className="mt-1 text-xs font-light leading-relaxed text-white/90">
                          {item.note}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f97316]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

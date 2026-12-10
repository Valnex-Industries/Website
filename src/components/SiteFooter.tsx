"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { COMPANY_LINKS, DIVISION_LINKS, PRODUCT_LINKS, UTILITY_LINKS } from "@/lib/nav";
import { useHashNav } from "@/lib/use-hash-nav";
import { BUSINESS, CONTACT, GROUP_ENTITIES, SITE_NAME } from "@/lib/site";
import { cn } from "@/utils/cn";

/** The verified listing once it exists; the canonical search URL until then. */
const MAPS_SEARCH_URL = BUSINESS.mapUrl ?? CONTACT.address.mapsUrl;

const BLOCK =
  "border-t border-[color:var(--brand-blue)]/10 pt-6 md:pt-7 xl:border-t-0 xl:pt-0";

export function SiteFooter() {
  const navigate = useHashNav();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[color:var(--brand-blue)]/10 bg-white pt-12 pb-8 md:pt-14 md:pb-9"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.03] filter invert"
      />

      <div className="relative mx-auto w-full px-5 sm:px-6 lg:px-10">
        {/* Mobile: full-width stacked blocks with 2-col lists where safe.
            Tablet (md..lg): two balanced 12-col rows (5+7, then 4+8 with India & UK side-by-side).
            Desktop (xl+): single balanced 12-col row (3+4+2+3) with 2-col Products so column heights match. */}
        <div className="grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-8 md:gap-y-8 xl:flex xl:items-start xl:justify-between xl:gap-8">
          {/* 1. Brand & Region Pills */}
          <div className="min-w-0 md:col-span-5 xl:max-w-[290px] xl:shrink-0 2xl:max-w-[320px]">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/valnex-logo.webp"
                alt={SITE_NAME}
                width={128}
                height={128}
                className="h-11 w-11 shrink-0 object-contain transition-transform duration-300 hover:scale-105"
              />
              <span className="font-orbitron flex flex-col items-center text-center text-sm font-extrabold uppercase leading-none tracking-[0.18em] text-[color:var(--brand-blue)]">
                <span className="pl-[0.18em]">Valnex Industries</span>
                <span className="mt-1 pl-[0.2em] text-[9px] font-bold tracking-[0.2em] opacity-80">
                  Private Limited
                </span>
                <span className="mt-1 pl-[0.08em] text-[7.5px] font-bold tracking-[0.08em] text-[#f97316]">
                  Quality &middot; Excellence &middot; Commitment
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] font-medium leading-relaxed text-[color:var(--brand-ink)]/70">
              Industrial chillers, plastics auxiliary equipment, and
              pharmaceutical ETO sterilizers built in Ahmedabad, with UK
              installation and service via {GROUP_ENTITIES.uk.legalName}.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/about"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--brand-ink)] transition-colors hover:border-[#f97316]/50 hover:text-[#f97316]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-blue)]" />
                India HQ
              </Link>
              <Link
                href="/uk"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[color:var(--brand-ink)] transition-colors hover:border-[#f97316]/50 hover:text-[#f97316]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                Valnex UK · {GROUP_ENTITIES.uk.legalName}
              </Link>
            </div>
          </div>

          {/* 2. Divisions + 2-Column Products */}
          <div
            className={cn(
              BLOCK,
              "min-w-0 md:col-span-7 md:border-t-0 md:pt-0 xl:shrink-0",
            )}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]/80">
                Divisions
              </span>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {DIVISION_LINKS.filter((d) => d.division).map((division) => (
                  <li key={division.href}>
                    <Link
                      href={division.href}
                      className="inline-flex items-center gap-1.5 py-0.5 text-[13px] font-bold text-[color:var(--brand-ink)] transition-colors hover:text-[#f97316]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                      {division.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]/80">
                Products
              </span>
              <ul className="mt-3 columns-2 gap-x-5 xl:gap-x-6 2xl:gap-x-8">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.label} className="mb-2 break-inside-avoid last:mb-0">
                    <Link
                      href={link.href}
                      onClick={(e) => navigate(e, link.href)}
                      className="inline-block py-0.5 text-[13px] font-medium leading-snug text-[color:var(--brand-ink)]/70 transition-colors hover:text-[#f97316]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. Company */}
          <div className={cn(BLOCK, "min-w-0 md:col-span-4 xl:shrink-0")}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]/80">
              Company
            </span>
            <ul className="mt-3 columns-2 gap-x-5 md:columns-1">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label} className="mb-2 break-inside-avoid last:mb-0">
                  <Link
                    href={link.href}
                    onClick={(e) => navigate(e, link.href)}
                    className="inline-block py-0.5 text-[13px] font-medium leading-snug text-[color:var(--brand-ink)]/70 transition-colors hover:text-[#f97316]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Global Operations & Contact (India HQ + VALNEX LTD) */}
          <div className={cn(BLOCK, "min-w-0 md:col-span-8 xl:max-w-[340px] 2xl:max-w-[390px]")}>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]/80">
              Global Operations &amp; Contact
            </span>

            <div className="mt-3 grid grid-cols-1 gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-ink)]/55">
                  India · Manufacturing HQ
                </p>
                <ul className="mt-2.5 flex flex-col gap-2.5 text-[13px] font-medium text-[color:var(--brand-ink)]/70">
                  <li className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                    {/* Marked up as a postal address and linked to Maps: it is the
                        same NAP string as the Business Profile, which is what lets
                        Google treat the listing and this site as one business. */}
                    <address className="not-italic leading-snug">
                      <a
                        href={MAPS_SEARCH_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#f97316]"
                      >
                        {CONTACT.address.full}
                      </a>
                    </address>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                    <div className="flex flex-wrap gap-x-3.5 gap-y-1">
                      {CONTACT.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, "")}`}
                          className="transition-colors hover:text-[#f97316]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="[overflow-wrap:anywhere] transition-colors hover:text-[#f97316]"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                  <li className="pl-6">
                    <Link
                      href="/inquiry"
                      className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
                    >
                      Inquiry
                      <ArrowRight
                        size={12}
                        strokeWidth={2.4}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[color:var(--brand-blue)]/10 pt-3.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[color:var(--brand-ink)]/55">
                  UK · {GROUP_ENTITIES.uk.legalName}
                </p>
                <ul className="mt-2.5 flex flex-col gap-2 text-[13px] font-medium text-[color:var(--brand-ink)]/70">
                  <li className="flex items-start gap-2.5">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                    <address className="not-italic leading-snug">
                      <a
                        href={GROUP_ENTITIES.uk.registeredOffice.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-[#f97316]"
                      >
                        {GROUP_ENTITIES.uk.registeredOffice.full}
                      </a>
                    </address>
                  </li>
                  {GROUP_ENTITIES.uk.contact.phones.length > 0 && (
                    <li className="flex items-start gap-2.5">
                      <Phone size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                      <div className="flex flex-wrap gap-x-3.5 gap-y-1">
                        {GROUP_ENTITIES.uk.contact.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, "")}`}
                            className="transition-colors hover:text-[#f97316]"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </li>
                  )}
                  {GROUP_ENTITIES.uk.contact.email && (
                    <li className="flex items-start gap-2.5">
                      <Mail size={15} className="mt-0.5 shrink-0 text-[#f97316]" />
                      <a
                        href={`mailto:${GROUP_ENTITIES.uk.contact.email}`}
                        className="[overflow-wrap:anywhere] transition-colors hover:text-[#f97316]"
                      >
                        {GROUP_ENTITIES.uk.contact.email}
                      </a>
                    </li>
                  )}
                  <li className="pl-6">
                    <Link
                      href="/uk"
                      className="group inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
                    >
                      Valnex UK Group
                      <ArrowRight
                        size={12}
                        strokeWidth={2.4}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col-reverse gap-4 border-t border-[color:var(--brand-blue)]/10 pt-6 text-[11px] font-medium tracking-wide text-[color:var(--brand-ink)]/50 md:mt-10 md:flex-row md:items-center md:justify-between md:gap-4">
          <span className="text-[#0055ff]">
            &copy; {new Date().getFullYear()} {SITE_NAME} &middot; UK Group:{" "}
            {GROUP_ENTITIES.uk.legalName}. All rights reserved.
          </span>
          <nav
            aria-label="Legal and site directory"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-6"
          >
            {UTILITY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1 transition-colors hover:text-[#f97316]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

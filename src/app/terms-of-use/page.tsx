import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema } from "@/lib/schema";
import { CONTACT, SITE_NAME } from "@/lib/site";

const TITLE = `Terms of Use | ${SITE_NAME}`;
const DESCRIPTION =
  `Terms governing use of the ${SITE_NAME} website, technical specifications, equipment catalog, and inquiry submissions.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/terms-of-use" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/terms-of-use",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const TERMS = [
  {
    index: "01",
    title: "Use of this website",
    paragraphs: [
      `This website is operated by ${SITE_NAME} to provide technical information, equipment catalogs, company background, and direct inquiry channels for industrial buyers and engineers.`,
      "By accessing or browsing this website, you agree to use it only for lawful business and informational purposes and not to disrupt, scrape maliciously, overload, or attempt unauthorized access to any form, API, or connected service.",
    ],
  },
  {
    index: "02",
    title: "Technical specifications & catalog figures",
    paragraphs: [
      "Product capacities, operating ranges, electrical ratings, dimensions, and model tables published on product pages, in /llms-full.txt, and in our downloadable Portfolio PDF are engineering reference ranges from our standard production series.",
      `Nothing on this website constitutes a binding offer, warranty, or contract of sale. Final machine sizing, custom engineering modifications, tolerances, pricing, lead times, and warranty terms are governed exclusively by a formal written quotation and purchase agreement issued by ${SITE_NAME}.`,
    ],
  },
  {
    index: "03",
    title: "Intellectual property",
    paragraphs: [
      `The ${SITE_NAME} name, wordmark, emblem, technical artwork, machine photographs, catalog PDF layouts, and site copy are the property of ${CONTACT.legalName} unless otherwise noted. You may download and share our Portfolio PDF and specification pages internally for procurement and engineering evaluation, provided attribution is preserved and materials are not altered or misrepresented.`,
    ],
  },
  {
    index: "04",
    title: "Inquiries & user-submitted information",
    paragraphs: [
      "When you submit an inquiry, drawing link, or duty specification, you confirm that the details are accurate and that you have authority to share any linked technical files for evaluation. How we process and store submitted details is described transparently in our Privacy Policy.",
    ],
  },
  {
    index: "05",
    title: "External services & links",
    paragraphs: [
      "This site links to external services such as WhatsApp (Meta) and Google Maps for your convenience. We do not control those external platforms and are not responsible for their availability, uptime, or separate terms.",
    ],
  },
  {
    index: "06",
    title: "Limitation of liability & updates",
    paragraphs: [
      "While we keep product documentation and availability accurate, this site and its downloads are provided on an \"as is\" informational basis without implied warranties of uninterrupted availability or fitness for an unverified process duty cycle. We may update these Terms of Use when products, tools, or legal obligations change.",
    ],
  },
  {
    index: "07",
    title: "Governing law & contact",
    paragraphs: [
      `These terms are governed by the laws of India, with jurisdiction in Ahmedabad, Gujarat. Questions regarding these terms or commercial quotations can be directed to ${CONTACT.email} or ${CONTACT.legalName}, ${CONTACT.address.full}`,
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Use", path: "/terms-of-use" },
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
            <span className="eyebrow text-white/45">Legal</span>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,6.5vw,4rem)] font-black leading-[1.02] tracking-tight text-white">
              Terms of Use.
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] font-light leading-relaxed text-white/65 sm:text-base md:text-lg">
              Clear guidelines on using our website, evaluating published
              machine specifications, and contacting our engineering team.
            </p>
            <p className="mt-4 font-orbitron text-[11px] font-bold tracking-[0.18em] text-[#f97316] uppercase">
              Effective: December 2026 &bull; {CONTACT.legalName}
            </p>
          </Reveal>
        </section>

        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10 lg:pb-32">
          <div className="border-t border-white/15">
            {TERMS.map((term, idx) => (
              <Reveal key={term.index} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="grid gap-6 border-b border-white/10 py-10 md:grid-cols-12 md:gap-10 md:py-12">
                  <div className="md:col-span-4">
                    <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#f97316]">
                      {term.index}
                    </span>
                    <h2 className="mt-2 text-xl font-bold leading-snug text-white md:text-2xl">
                      {term.title}
                    </h2>
                  </div>
                  <div className="space-y-4 md:col-span-8">
                    {term.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm font-light leading-relaxed text-white/75 md:text-[15px]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 text-xs font-semibold text-white/60">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#f97316]"
            >
              Privacy Policy &rarr;
            </Link>
            <Link
              href="/sitemap"
              className="transition-colors hover:text-[#f97316]"
            >
              Sitemap &rarr;
            </Link>
            <Link
              href="/inquiry"
              className="transition-colors hover:text-[#f97316]"
            >
              Request a Quote &rarr;
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

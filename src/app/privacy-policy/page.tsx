import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema } from "@/lib/schema";
import { CONTACT, PRIVACY_SUMMARY, SITE_NAME } from "@/lib/site";

const TITLE = `Privacy Policy | ${SITE_NAME}`;
const DESCRIPTION =
  `How ${SITE_NAME} handles website analytics, inquiries, WhatsApp clicks, and newsletter signups with ethical transparency.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    title: TITLE,
    description: DESCRIPTION,
    url: "/privacy-policy",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SECTIONS = [
  {
    index: "01",
    title: "Our principle: transparency first",
    paragraphs: [
      `${SITE_NAME} builds and supplies industrial equipment for manufacturing plants from our facility in Ahmedabad, Gujarat, India. Our business is machinery and engineering — not harvesting or monetizing personal data.`,
      PRIVACY_SUMMARY,
    ],
  },
  {
    index: "02",
    title: "Cookieless first-party analytics & Web Vitals",
    paragraphs: [
      "When you browse this site, our first-party beacon (/api/collect) records aggregate traffic, navigation, and performance metrics: page paths visited, page-to-page route transition timing (origin/destination route paths, load latency, viewport dimensions, and reduced-motion preference), page duration, Core Web Vitals (LCP, CLS, INP, FCP, TTFB), referring domain, device/browser class, and approximate edge-derived country/region/city.",
      "We do not write tracking cookies or localStorage profiles to your device. Visitor uniqueness is computed server-side using a daily-rotating SHA-256 hash combining a server secret, the calendar date (IST), IP address, and user-agent — so the identifier resets every midnight and cannot link visits across separate days. Raw IP addresses are never written to our analytics tables.",
      "The browser stores only a single temporary sessionStorage key (vx-intro) so the opening brand animation does not replay while you stay in the same browser tab. We also mount Vercel Analytics and Vercel Speed Insights to observe aggregate traffic and performance trends.",
    ],
  },
  {
    index: "03",
    title: "Technical inquiries & quote requests",
    paragraphs: [
      "When you submit the inquiry form (/inquiry), we collect the contact and technical details you enter — name, company, work email, optional phone number, requested machine, application notes, expected volume, timeline, optional drawing URL, and your message.",
      "These details are stored in our database (Supabase) and delivered via email (Resend / SMTP) strictly so an engineer can review your specification, send an automated acknowledgment with our equipment catalog PDF, and respond with feasibility notes or a formal quote.",
    ],
  },
  {
    index: "04",
    title: "WhatsApp inquiry links",
    paragraphs: [
      "Clicking a WhatsApp inquiry button routes briefly through /go/whatsapp before redirecting you to Meta's WhatsApp (wa.me). That redirect logs the initiating page, product slug, prefilled message template, country, device/browser category, and daily-hashed visitor ID so we know which product lines generate buyer interest.",
      "It does not read your WhatsApp account, messages, or whether you hit send inside WhatsApp. Once you leave for WhatsApp, Meta's privacy policy governs that conversation.",
    ],
  },
  {
    index: "05",
    title: "News & offers newsletter",
    paragraphs: [
      "Subscribing on our Newsroom uses double opt-in: your address remains pending until you click the confirmation link emailed to you. We store a hashed IP address (signup_ip_hash) and browser user-agent solely as proof of opt-in consent, never the raw IP address. Every email and confirmation page includes an immediate unsubscribe link.",
    ],
  },
  {
    index: "06",
    title: "What we do not do — and future changes",
    paragraphs: [
      "We do not sell, rent, or trade your personal or company details to data brokers, ad networks, or unrelated third parties. We do not run cross-site retargeting or behavioral ad profiling.",
      "We do not engage in any unlawful data practices today. Looking ahead, if our platform introduces new capabilities in the future — such as customer portals, CRM integrations, WhatsApp Business Cloud API messaging, or optional analytics tools — any resulting change in how data is collected or used will comply with applicable law (including India's Digital Personal Data Protection Act, 2023) and will be clearly documented on this page before or as those changes take effect.",
    ],
  },
  {
    index: "07",
    title: "Your rights & how to reach us",
    paragraphs: [
      `You may ask what personal details we hold from an inquiry or newsletter signup, request corrections, or ask us to delete your inquiry or subscriber records at any time by emailing ${CONTACT.email} or writing to ${CONTACT.legalName}, ${CONTACT.address.full}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative w-full bg-[color:var(--brand-ink)]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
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
            <span className="eyebrow text-white/45">Legal &amp; Data Ethics</span>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,6.5vw,4rem)] font-black leading-[1.02] tracking-tight text-white">
              Privacy Policy.
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] font-light leading-relaxed text-white/65 sm:text-base md:text-lg">
              A plain, factual account of what data this website collects, why
              it is collected, and our commitment to transparent practices now
              and as our services grow.
            </p>
            <p className="mt-4 font-orbitron text-[11px] font-bold tracking-[0.18em] text-[#f97316] uppercase">
              Effective: December 2026 &bull; {CONTACT.legalName}
            </p>
          </Reveal>
        </section>

        <section className="relative mx-auto w-full max-w-[1280px] px-5 pb-20 sm:px-6 md:pb-28 lg:px-10 lg:pb-32">
          <div className="border-t border-white/15">
            {SECTIONS.map((section, idx) => (
              <Reveal key={section.index} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="grid gap-6 border-b border-white/10 py-10 md:grid-cols-12 md:gap-10 md:py-12">
                  <div className="md:col-span-4">
                    <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#f97316]">
                      {section.index}
                    </span>
                    <h2 className="mt-2 text-xl font-bold leading-snug text-white md:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                  <div className="space-y-4 md:col-span-8">
                    {section.paragraphs.map((paragraph, pIdx) => (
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
              href="/terms-of-use"
              className="transition-colors hover:text-[#f97316]"
            >
              Terms of Use &rarr;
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
              Contact Engineering Desk &rarr;
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

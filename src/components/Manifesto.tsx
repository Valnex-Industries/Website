"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { PRODUCTS } from "@/lib/products";

/**
 * Every figure here has to be one the company can stand behind if a customer
 * checks it. The previous set — founded 1962, 24 plants, 3,400+ staff, 99.2%
 * on-time — was placeholder copy, and contradicted by the public incorporation
 * record (Valnex Industries Private Limited, 05 Aug 2021).
 *
 * The product count is derived rather than typed, so it cannot go stale.
 */
function stats(productCount: number) {
  return [
    { value: "2021", label: "Founded in Ahmedabad" },
    { value: String(productCount), label: "Product lines" },
    { value: "Gujarat", label: "Manufacturing base" },
    { value: "2", label: "Satisfied clients" },
  ];
}

export function Manifesto({
  productCount = PRODUCTS.length,
}: {
  productCount?: number;
}) {
  const STATS = stats(productCount);

  return (
    <section
      id="company"
      className="relative py-20 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow text-[#f97316]">Company profile</span>
            <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.5rem)] font-black leading-[0.98] tracking-tight text-white">
              Built to respond.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            {/* "For decades" and "twenty years without a service call" were
                removed with the stats above: the first is contradicted by the
                2021 incorporation date, the second is a durability claim no
                document supports. The voice is unchanged. */}
            <p className="text-base font-normal leading-relaxed text-white md:text-lg">
              Valnex Industries Private Limited manufactures in Ahmedabad, Gujarat,
              India the equipment a production line cannot afford to lose: the{" "}
              <Link
                href="/products/chillers"
                className="font-normal text-white underline decoration-[#f97316]/60 underline-offset-4 transition-colors hover:text-[#f97316]"
              >
                industrial chillers
              </Link>{" "}
              that hold tolerance under thermal load, the{" "}
              <Link
                href="/products/volumetric-feeder"
                className="font-normal text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#f97316]"
              >
                volumetric feeders
              </Link>{" "}
              that cannot drift, the{" "}
              <Link
                href="/products/flake-cutter"
                className="font-normal text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#f97316]"
              >
                flake cutters
              </Link>{" "}
              that keep cycling, and the{" "}
              <Link
                href="/divisions/pharmaceutical"
                className="font-normal text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#f97316]"
              >
                ETO sterilizers
              </Link>{" "}
              built for healthcare and pharmaceutical plants.
            </p>
            <p className="mt-6 text-base font-normal leading-relaxed text-white md:text-lg">
              We keep thermal management, materials processing, and automation
              under one roof in Dhamatvan, Ahmedabad, so every system is validated
              before it reaches a customer line across India or the UK. That is
              what we mean by the power to respond.
            </p>
          </Reveal>
        </div>

        {/* Square corners, but held inside the page gutter rather than run to
            the viewport edge. Hairlines are the parent showing through the
            gap, which redraws itself across the 2→4 column change without
            per-cell border rules. */}
        <div className="mt-14 grid grid-cols-2 gap-px bg-[color:var(--brand-ink)]/10 md:mt-20 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="min-w-0 bg-white">
              <div className="flex h-full min-w-0 flex-col gap-2 p-5 sm:p-6 md:p-8">
                {/* Capped well below the cell width: "Gujarat" is the widest
                    value and Orbitron is a wide face, so at 1024px — where the
                    band first splits into four — it has only ~188px to sit in. */}
                <span className="font-orbitron text-[clamp(1.5rem,5vw,2.25rem)] font-black leading-none tracking-tight text-[#f97316] xl:text-[2.5rem]">
                  {stat.value}
                </span>
                <span className="eyebrow text-[color:var(--brand-ink)]/55">
                  {stat.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

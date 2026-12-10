import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { divisionHref } from "@/lib/divisions";
import { belongsToDivision, productHref, type Product } from "@/lib/products";
import { ABOUT_LINES_LEDE } from "@/lib/about";
import { cn } from "@/utils/cn";

/** The spec that sizes a machine for a buyer, in the order worth trying. */
const SIZING_SPECS = [
  "Cooling capacity",
  "Hopper capacity",
  "Throughput",
  "Nominal throughput",
  "Dosing capacity",
  "Moisture extraction",
  "Heating capacity",
  "Laser power",
  "Chamber volume",
];

/** A product's headline range, read from its confirmed specs. Products with
 *  no specs yet show none rather than a guess. The catalogue's en dashes are
 *  set as plain hyphens to match the rest of this page. */
function sizingFor(product: Product): string | undefined {
  for (const label of SIZING_SPECS) {
    const spec = product.specs.find((s) => s.label === label);
    if (spec) return spec.value.replace(/\s*–\s*/g, " - ");
  }
  return undefined;
}

function ProductLineCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const sizing = sizingFor(product);
  return (
    <li className={cn("bg-[color:var(--brand-ink)]", className)}>
      <Link
        href={productHref(product.slug)}
        className="group flex h-full min-h-32 flex-col justify-between gap-5 p-4 transition-colors duration-300 hover:bg-[#071c52] sm:p-6 md:min-h-44 md:p-7"
      >
        <span className="flex items-start justify-between gap-4">
          <span className="font-orbitron text-xs font-bold tracking-[0.2em] text-white/35">
            {product.index}
          </span>
          <ArrowUpRight
            size={18}
            strokeWidth={2}
            aria-hidden="true"
            className="text-white/40 transition-colors duration-300 group-hover:text-[#f97316]"
          />
        </span>
        <span>
          <span className="block text-[15px] font-bold leading-snug text-white sm:text-lg">
            {product.title}
          </span>
          {sizing && (
            <span className="mt-1 block text-sm font-light text-white/90">
              {sizing}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}

/**
 * Every line the plant builds, grouped cleanly into Plastic Division (8 lines)
 * and Med/Pharma Division (ETO units, utilities, and consumables).
 */
export function AboutLines({ products }: { products: Product[] }) {
  const plasticProducts = products.filter((p) =>
    belongsToDivision(p, "plastic"),
  );
  const pharmaOrder = [
    "eto-sterilizer-vertical",
    "eto-sterilizer-horizontal",
    "chillers",
    "dehumidifier",
    "eto-cartridges",
    "self-sealing-pouches",
    "packing-rolls",
  ];
  const pharmaProducts = products
    .filter((p) => belongsToDivision(p, "pharmaceutical"))
    .sort((a, b) => {
      const ia = pharmaOrder.indexOf(a.slug);
      const ib = pharmaOrder.indexOf(b.slug);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  const pharmaEquipment = pharmaProducts.slice(0, 4);
  const pharmaConsumables = pharmaProducts.slice(4);

  return (
    <section className="relative py-20 md:py-28">
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div>
          <h2 className="max-w-3xl text-[clamp(1.9rem,4.2vw,3.25rem)] font-black leading-[1.02] tracking-tight text-white">
            {products.length} lines, one plant.
          </h2>
          <p className="mt-6 max-w-[60ch] text-base font-light leading-relaxed text-white md:text-lg">
            {ABOUT_LINES_LEDE}
          </p>
        </div>

        {/* 01 · Plastic Division (8 lines) */}
        <div className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
            <span className="font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-[#f97316]">
              01 &middot; Plastic Division
            </span>
            <Link
              href={divisionHref("plastic")}
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#f97316]"
            >
              Explore Plastic Division
              <ArrowRight
                size={13}
                strokeWidth={2.2}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {plasticProducts.map((product) => (
              <ProductLineCard key={product.slug} product={product} />
            ))}
          </ul>
        </div>

        {/* 02 · Med/Pharma Division (Sterilizers, Utilities & Consumables) */}
        {pharmaProducts.length > 0 && (
          <div className="mt-10 md:mt-12">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <span className="font-orbitron text-xs font-bold uppercase tracking-[0.2em] text-[#f97316]">
                02 &middot; Med/Pharma Division
              </span>
              <Link
                href={divisionHref("pharmaceutical")}
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#f97316]"
              >
                Explore Med/Pharma Division
                <ArrowRight
                  size={13}
                  strokeWidth={2.2}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-12">
              {pharmaEquipment.map((product) => (
                <ProductLineCard
                  key={`mp-${product.slug}`}
                  product={product}
                  className="lg:col-span-3"
                />
              ))}
              {pharmaConsumables.map((product, index) => (
                <ProductLineCard
                  key={`mp-${product.slug}`}
                  product={product}
                  className={
                    index === pharmaConsumables.length - 1 &&
                    pharmaConsumables.length % 2 === 1
                      ? "col-span-2 lg:col-span-4"
                      : "lg:col-span-4"
                  }
                />
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

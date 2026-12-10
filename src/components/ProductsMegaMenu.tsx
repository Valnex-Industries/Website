"use client";

import { CdnImage } from "@/components/CdnImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PRODUCT_LINKS } from "@/lib/nav";
import { useHashNav } from "@/lib/use-hash-nav";
import { MENU_IN, MENU_OUT } from "@/lib/motion";
import { cn } from "@/utils/cn";

/* Outer white sheet unfolds smoothly downward from the bottom edge of the
   navbar on the exact same MENU_IN / MENU_OUT clock as the header bar. */
const sheetVariants: Variants = {
  hidden: {
    clipPath: "inset(0% 0% 100% 0%)",
    opacity: 0,
    transition: MENU_OUT,
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: MENU_IN,
  },
};

/* Inner content glides softly downward inside the unfolding sheet without
   stagger lag, so the navbar never sits empty/white ahead of the tiles. */
const innerVariants: Variants = {
  hidden: {
    y: -14,
    opacity: 0,
    transition: MENU_OUT,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: MENU_IN,
  },
};

/**
 * Stays mounted once the Navbar has rendered it, and is shown and hidden
 * through `open` rather than mounted on hover so opening is a pure slide reveal.
 */
export function ProductsMegaMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: () => void;
}) {
  const navigate = useHashNav();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={reduceMotion ? undefined : sheetVariants}
      initial={reduceMotion ? { opacity: 0 } : "hidden"}
      animate={
        reduceMotion
          ? { opacity: open ? 1 : 0, transition: { duration: 0.12 } }
          : open
            ? "visible"
            : "hidden"
      }
      inert={!open}
      aria-hidden={!open}
      className={cn(
        "absolute left-0 top-full hidden w-full origin-top border-t border-[color:var(--brand-blue)]/10 bg-white shadow-2xl xl:block will-change-[clip-path,opacity]",
        !open && "pointer-events-none",
      )}
    >
      <motion.div
        variants={reduceMotion ? undefined : innerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? { opacity: open ? 1 : 0 } : open ? "visible" : "hidden"}
        className="mx-auto w-full max-w-[1280px] px-6 py-10 lg:px-10 will-change-transform"
      >
        <div className="grid grid-cols-12 gap-8 xl:gap-10">
          <div className="col-span-3 border-r border-black/5 pr-8">
            <h2 className="text-2xl font-black tracking-tight text-[color:var(--brand-ink)]">
              Products
            </h2>
            <p className="mt-2 text-sm font-medium text-[color:var(--brand-ink)]/50">
              Plastic &amp; Med/Pharma Divisions
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/divisions/plastic"
                onClick={onClose}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
              >
                Plastic Division · 8 lines
              </Link>
              <Link
                href="/divisions/pharmaceutical"
                onClick={onClose}
                className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
              >
                Med/Pharma Division · 7 items
              </Link>
            </div>
            <Link
              href="/#products"
              onClick={(e) => navigate(e, "/#products", onClose)}
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#f97316]"
            >
              View all products
              <ArrowRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Compact square thumbnails grouped by division keep the full
              machine visible while the surrounding link remains the target. */}
          <div className="col-span-9 space-y-6">
            <div>
              <div className="mb-2.5 flex items-center justify-between border-b border-black/5 pb-2">
                <span className="font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                  01 · Plastic Division
                </span>
                <Link
                  href="/divisions/plastic"
                  onClick={onClose}
                  className="text-[11px] font-bold text-[color:var(--brand-blue)] hover:text-[#f97316]"
                >
                  Open division
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-x-4 gap-y-2.5">
                {PRODUCT_LINKS.filter(
                  (p) => p.subDivisions.includes("plastic") || p.division !== "pharmaceutical",
                ).map((product) => (
                  <div key={product.label}>
                    <Link
                      href={product.href}
                      onClick={(e) => navigate(e, product.href, onClose)}
                      className="group flex min-h-20 items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2"
                    >
                      <div className="relative flex aspect-square w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#08131f]">
                        {product.image ? (
                          <CdnImage
                            src={product.image}
                            alt={product.label}
                            fill
                            loading="eager"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="64px"
                          />
                        ) : (
                          <span className="font-orbitron text-[10px] font-bold uppercase tracking-wider text-white/75">
                            PL
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs font-bold leading-snug tracking-wide text-[color:var(--brand-ink)] transition-colors group-hover:text-[#f97316]">
                        {product.label}
                      </h3>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2.5 flex items-center justify-between border-b border-black/5 pb-2">
                <span className="font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                  02 · Med/Pharma Division
                </span>
                <Link
                  href="/divisions/pharmaceutical"
                  onClick={onClose}
                  className="text-[11px] font-bold text-[color:var(--brand-blue)] hover:text-[#f97316]"
                >
                  Open Med/Pharma Division
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-x-4 gap-y-2.5">
                {PRODUCT_LINKS.filter((p) =>
                  p.subDivisions.includes("pharmaceutical"),
                ).map((product) => (
                  <div key={product.label}>
                    <Link
                      href={product.href}
                      onClick={(e) => navigate(e, product.href, onClose)}
                      className="group flex min-h-20 items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2"
                    >
                      <div className="relative flex aspect-square w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-black/10 bg-white">
                        {product.image ? (
                          <CdnImage
                            src={product.image}
                            alt={product.label}
                            fill
                            loading="eager"
                            className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                            sizes="64px"
                          />
                        ) : (
                          <span className="font-orbitron px-1 text-center text-[9px] font-bold uppercase tracking-wider text-[color:var(--brand-blue)]">
                            MP
                          </span>
                        )}
                      </div>
                      <h3 className="text-xs font-bold leading-snug tracking-wide text-[color:var(--brand-ink)] transition-colors group-hover:text-[#f97316]">
                        {product.label}
                      </h3>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

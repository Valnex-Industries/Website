"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { CdnImage } from "@/components/CdnImage";
import { MENU_IN, MENU_OUT } from "@/lib/motion";
import { cn } from "@/utils/cn";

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

const DIVISION_PREVIEWS = [
  {
    href: "/divisions/plastic",
    eyebrow: "01 · Plastic",
    title: "Plastic Division",
    tagline: "8 auxiliary lines for plant production.",
    surface: "dark" as const,
    images: [
      { src: "/products/product-chillers.webp", alt: "Air/Water Cooled Chiller" },
      { src: "/products/product-flake-cutter.webp", alt: "Flake Cutter" },
    ],
  },
  {
    href: "/divisions/pharmaceutical",
    eyebrow: "02 · Pharma & Medical",
    title: "Pharmaceutical Division",
    tagline: "ETO gas sterilizers, 55 to 250 L.",
    surface: "light" as const,
    images: [
      { src: "/assets/eto/eto-vertical.webp", alt: "Vertical ETO Sterilizer" },
      { src: "/assets/eto/eto-horizontal.webp", alt: "Horizontal ETO Sterilizer" },
    ],
  },
] as const;

export function DivisionsMegaMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      id="divisions-mega-menu"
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
        className="mx-auto w-full max-w-[1280px] px-6 py-8 lg:px-10 will-change-transform"
      >
        <div className="grid grid-cols-12 items-center gap-8 xl:gap-10">
          <div className="col-span-3 border-r border-black/8 pr-7">
            <h2 className="text-2xl font-black tracking-tight text-[color:var(--brand-ink)]">
              Divisions
            </h2>
            <p className="mt-2 text-sm font-medium text-[color:var(--brand-ink)]/55">
              Two manufacturing verticals.
            </p>
            <Link
              href="/divisions"
              onClick={onClose}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#f97316]"
            >
              All divisions
              <ArrowRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="col-span-9 grid grid-cols-2 gap-5">
            {DIVISION_PREVIEWS.map((division) => {
              const isLight = division.surface === "light";

              return (
                <Link
                  key={division.href}
                  href={division.href}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-5 rounded-2xl border border-black/8 bg-[#f8fafc] p-5 transition-all duration-300 hover:border-[#f97316]/50 hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(2,16,46,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316] focus-visible:ring-offset-2"
                >
                  <div className="min-w-0">
                    <span className="font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                      {division.eyebrow}
                    </span>
                    <h3 className="mt-2 text-lg font-black tracking-tight text-[color:var(--brand-ink)] transition-colors group-hover:text-[color:var(--brand-blue)]">
                      {division.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-[color:var(--brand-ink)]/65">
                      {division.tagline}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--brand-blue)] transition-colors group-hover:text-[#f97316]">
                      Explore division
                      <ArrowRight
                        size={13}
                        strokeWidth={2.4}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {division.images.map((img) => (
                      <div
                        key={img.src}
                        className={cn(
                          "relative h-20 w-16 overflow-hidden rounded-xl border transition-transform duration-300 group-hover:-translate-y-0.5",
                          isLight
                            ? "border-black/10 bg-white"
                            : "border-black/10 bg-[#08131f]",
                        )}
                      >
                        <CdnImage
                          src={img.src}
                          alt={img.alt}
                          fill
                          loading="eager"
                          className={cn(
                            "transition-transform duration-500 group-hover:scale-105",
                            isLight ? "object-contain p-1.5" : "object-cover",
                          )}
                          sizes="64px"
                        />
                      </div>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

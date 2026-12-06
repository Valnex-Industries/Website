"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { GROUP_ENTITIES } from "@/lib/site";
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

export function GroupUtilityBar({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const { india, uk } = GROUP_ENTITIES;

  return (
    <motion.div
      id="group-utility-panel"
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
          {/* Left intro */}
          <div className="col-span-3 border-r border-black/8 pr-7">
            <h2 className="text-2xl font-black tracking-tight text-[color:var(--brand-ink)]">
              Global Group
            </h2>
            <p className="mt-2 text-sm font-medium text-[color:var(--brand-ink)]/55">
              India engineering. UK service.
            </p>
            <Link
              href="/inquiry"
              onClick={onClose}
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#f97316]"
            >
              Contact our team
              <ArrowRight
                size={14}
                strokeWidth={2.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Right dual-region cards */}
          <div className="col-span-9 grid grid-cols-2 gap-5">
            {/* India Manufacturing HQ */}
            <div className="group flex flex-col justify-between rounded-2xl border border-black/8 bg-[#f8fafc] p-6 transition-all duration-300 hover:border-[color:var(--brand-blue)]/35 hover:bg-white hover:shadow-[0_14px_34px_-14px_rgba(2,16,46,0.12)]">
              <div>
                <span className="inline-flex items-center gap-2 font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-blue)]" />
                  01 · India HQ
                </span>
                <h3 className="mt-2.5 text-lg font-black tracking-tight text-[color:var(--brand-ink)]">
                  {india.legalName}
                </h3>
                <p className="mt-1 text-[13px] text-[color:var(--brand-ink)]/65">
                  In-house design &amp; plant manufacturing.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/8 pt-4">
                <Link
                  href={india.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--brand-blue)] transition-colors hover:text-[#f97316]"
                >
                  Plant profile
                  <ArrowRight
                    size={13}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[color:var(--brand-ink)]/50">
                  <MapPin size={12} strokeWidth={1.8} className="text-[#f97316]" />
                  Ahmedabad, Gujarat
                </span>
              </div>
            </div>

            {/* United Kingdom Group */}
            <div className="group flex flex-col justify-between rounded-2xl bg-[color:var(--brand-ink)] p-6 text-white transition-all duration-300 hover:bg-[#051842] hover:shadow-[0_16px_38px_-14px_rgba(2,16,46,0.38)]">
              <div>
                <span className="inline-flex items-center gap-2 font-orbitron text-[10px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f97316]" />
                  02 · United Kingdom
                </span>
                <h3 className="mt-2.5 text-lg font-black tracking-tight text-white">
                  {uk.legalName}
                </h3>
                <p className="mt-1 text-[13px] text-white/70">
                  UK installation, repair &amp; electrical support.
                </p>
              </div>

              <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-white/12 pt-4">
                <Link
                  href={uk.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f97316] transition-colors hover:text-orange-300"
                >
                  Explore Valnex UK
                  <ArrowRight
                    size={13}
                    strokeWidth={2.4}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <a
                  href={uk.registeredOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-white/60 transition-colors hover:text-white"
                >
                  <MapPin size={12} strokeWidth={1.8} className="text-[#f97316]" />
                  <span>Harrow, London</span>
                  <ArrowUpRight size={11} strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Download } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";
import { NAV_ITEMS } from "@/lib/nav";
import { SITE_NAME } from "@/lib/site";
import { useHashNav } from "@/lib/use-hash-nav";
import { DRAWER_TRANSITION, MENU_IN, MENU_OUT, PANEL_EASE } from "@/lib/motion";
import { ProductsMegaMenu } from "./ProductsMegaMenu";
import { MobileNav } from "./MobileNav";
import { useWhatsAppHref } from "@/lib/use-whatsapp-href";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export function Navbar() {
  const whatsapp = useWhatsAppHref();
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  /** Hover menus are a mouse affordance. On touch they latch open and swallow
   *  the first tap, so they are only wired up for real pointers. */
  const [canHover, setCanHover] = useState(false);

  /** False until the first scroll reading has landed. A page reloaded halfway
   *  down hydrates with the bar clear and only then learns it is scrolled; that
   *  first correction snaps instead of fading in half a second late. */
  const [settled, setSettled] = useState(false);
  /** The mega menu mounts once, ahead of the first hover, so its thumbnails
   *  are already downloaded when it opens. */
  const [menuMounted, setMenuMounted] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const navigate = useHashNav();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 40);
    onScroll();
    const frame = requestAnimationFrame(() => setSettled(true));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Pre-mount after a short paint breath so thumbnails are warm and decoded
     well before hover without blocking initial LCP. */
  useEffect(() => {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setMenuMounted(true), {
        timeout: 400,
      });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setMenuMounted(true), 250);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHover(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const isLightMode = activeDropdown !== null;
  /* Text, icons, white bar, and dropdown sheet all share MENU_IN (380ms) and
     MENU_OUT (240ms) on PANEL_EASE so nothing flashes white ahead of the menu. */
  const tone = isLightMode
    ? "duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
    : "duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <header
      onMouseLeave={() => setActiveDropdown(null)}
      className={cn(
        /* No background, filter or transform on the header itself. A
           backdrop-filter here made the header the containing block for the
           drawer's `position: fixed` panel and scrim, so for the half second
           the glass took to fade the drawer was squeezed into the 64px bar —
           the white strip that flashed on open and close. The surfaces live
           on the layers below instead. */
        "fixed inset-x-0 top-0",
        /* Above the drawer (110) and its scrim (105) while open, so the bar
           reads as one continuous header rather than the panel covering it.
           That is also why the panel carries no wordmark of its own. */
        open ? "z-[120]" : "z-[100]",
      )}
    >
      {/* Glass, once the page has scrolled. Gives way to the drawer on the
          drawer's own slide, so the two move as one. */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: condensed && !open ? 1 : 0 }}
        transition={
          reduceMotion || !settled ? { duration: 0 } : DRAWER_TRANSITION
        }
        className="pointer-events-none absolute inset-0 border-b border-white/10 bg-[rgba(2,16,46,0.5)] backdrop-blur-md"
      />
      {/* White, while the mega menu is open: one sheet with the menu, on the
          menu's timing. Laid over the glass rather than replacing it, so the
          bar crossfades instead of passing through a muddy navy-to-white mix. */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isLightMode ? 1 : 0 }}
        transition={
          reduceMotion ? { duration: 0 } : isLightMode ? MENU_IN : MENU_OUT
        }
        className="pointer-events-none absolute inset-0 bg-white"
      />

      <div
        className={cn(
          /* The drawer renders inside this header, so once the header becomes
             a stacking context the panel (z-110) would paint over the bar's own
             contents. This lifts the wordmark and toggle back above it. */
          /* Fixed height, always. Nothing -- scroll, hover, or the drawer --
             may resize this bar: a header that changes height mid-scroll drags
             the whole page with it. `condensed` still drives the background,
             which is the part that should react to scrolling. */
          "relative z-[130] mx-auto flex h-[74px] items-center justify-between gap-4 px-5 sm:h-[78px] sm:px-6 lg:h-[82px] lg:gap-6 lg:px-10"
        )}
      >
        <Link
          href="/"
          className={cn(
            "group relative flex items-center gap-2.5 sm:gap-3",
            /* Orbitron is a wide display face, so the tracking comes down a
               notch from the body-font original to keep the wordmark clear of
               the burger on small screens. */
            "font-orbitron whitespace-nowrap text-[11px] font-extrabold uppercase tracking-[0.14em] transition-colors sm:text-sm md:text-base lg:text-sm sm:tracking-[0.2em]",
            open
              ? "text-[color:var(--brand-blue)] sm:text-white duration-150 delay-[250ms] sm:delay-0 sm:duration-500"
              : isLightMode
                ? `text-[color:var(--brand-ink)] delay-0 ${tone}`
                : `text-white delay-0 ${tone}`
          )}
        >
          <Image
            src="/assets/valnex-logo.webp"
            alt={SITE_NAME}
            width={128}
            height={128}
            priority
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12 md:h-[52px] md:w-[52px] transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
          />
          <span className="flex flex-col items-center text-center leading-none">
            <span className="pl-[0.14em] sm:pl-[0.2em]">Valnex Industries</span>
            <span className="mt-1 pl-[0.18em] text-[7.5px] font-bold tracking-[0.18em] opacity-80 sm:pl-[0.22em] sm:text-[9px] sm:tracking-[0.22em]">
              Private Limited
            </span>
            <span className="mt-1 pl-[0.06em] text-[6.5px] font-bold tracking-[0.06em] text-[#f97316] sm:pl-[0.08em] sm:text-[7.5px] sm:tracking-[0.08em]">
              Quality &middot; Excellence &middot; Commitment
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex h-full">
          {NAV_ITEMS.map((link) => {
            const linkClass = cn(
              "group flex items-center gap-1.5 whitespace-nowrap px-3.5 py-7 text-[13.5px] 2xl:text-sm font-bold tracking-wide transition-colors",
              tone,
              isLightMode
                ? "text-[color:var(--brand-ink)]/70 hover:text-[#f97316]"
                : "text-white/85 hover:text-white",
            );

            return (
              <div
                key={link.label}
                className="h-full flex items-center"
                onMouseEnter={() => {
                  if (!canHover) return;
                  setActiveDropdown(link.children ? link.label : null);
                }}
              >
                {link.download ? (
                  <a
                    href={link.href}
                    download={link.download}
                    aria-label={link.label}
                    title={link.label}
                    onClick={() => setActiveDropdown(null)}
                    className={linkClass}
                  >
                    {link.shortLabel ?? link.label}
                    <Download
                      size={14}
                      strokeWidth={2.2}
                      className="opacity-70 transition-transform group-hover:translate-y-0.5"
                    />
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    onClick={(e) =>
                      navigate(e, link.href, () => setActiveDropdown(null))
                    }
                    className={linkClass}
                  >
                    {link.shortLabel ?? link.label}
                    {link.children && (
                      <ChevronDown
                        size={14}
                        strokeWidth={2.2}
                        className="opacity-65 transition-transform group-hover:translate-y-0.5"
                      />
                    )}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 xl:flex">
          <Link
            href="/inquiry"
            className={cn(
              "group flex items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-[13.5px] 2xl:text-sm font-semibold transition-colors",
              tone,
              isLightMode
                ? "border-[color:var(--brand-ink)]/20 text-[color:var(--brand-ink)] hover:bg-black/5"
                : "border-white/35 text-white hover:bg-white/10"
            )}
          >
            Inquiry
            <ArrowRight
              size={14}
              strokeWidth={2.4}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
          {/* Leaves the site, so a plain anchor rather than next/link, and
              noreferrer alongside the new tab. */}
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-2.5 text-[13.5px] 2xl:text-sm font-bold transition-[transform,background-color,color] hover:-translate-y-0.5",
              tone,
              /* Inverted in light mode: the bar turns white behind a mega
                 menu, so a white pill would vanish into it. */
              isLightMode
                ? "bg-[#25D366] text-white"
                : "bg-white text-[#25D366]"
            )}
          >
            WhatsApp inquiry
            <span
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full transition-colors",
                tone,
                isLightMode ? "bg-white" : "bg-[#25D366]"
              )}
            >
              <WhatsAppIcon
                size={11}
                className={isLightMode ? "text-[#25D366]" : "text-white"}
              />
            </span>
          </a>
        </div>

        {/* Mobile / tablet toggle — 44px target, sits flush with the padding.
            Stacked above the drawer (z-110) so it stays the one control that
            opens and closes the menu; the panel therefore carries no X of its
            own, and the icon flips to ink once the white panel is behind it. */}
        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={cn(
            "relative z-[10] -mr-2 flex h-11 w-11 md:h-14 md:w-14 md:scale-125 items-center justify-center transition-colors duration-300 xl:hidden",
            /* A brighter red than the #c81e1e used for form errors. That one is
               tuned to stay readable as small body text; this is a 2px icon
               stroke on white, where high chroma reads as intent rather than
               as a warning. */
            open
              ? "text-[#fb2c36]"
              : isLightMode
                ? "text-[color:var(--brand-ink)]"
                : "text-white"
          )}
          onClick={() => setOpen((v) => !v)}
        >
          <BurgerIcon open={open} />
        </button>
      </div>

      {/* Desktop mega menu: mounted from idle (or the first hover, whichever
          comes first) and kept, so opening it is an animation, not a load. */}
      {(menuMounted || activeDropdown === "Products") && (
        <ProductsMegaMenu
          open={activeDropdown === "Products"}
          onClose={() => setActiveDropdown(null)}
        />
      )}

      <MobileNav
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
      />
    </header>
  );
}

/**
 * Three bars that morph into an ✕ with a two-phase, butter-smooth animation.
 *
 * Phase 1 (hamburger → X): bars slide to centre, then rotate into the cross.
 * Phase 2 (X → hamburger): bars un-rotate, then slide back to their slots.
 *
 * Uses Framer Motion's `animate` prop so the sequence is GPU-composited and
 * each bar gets its own staggered keyframes.
 */
function BurgerIcon({ open }: { open: boolean }) {
  const shared = {
    position: "absolute" as const,
    left: 0,
    height: 2,
    width: "100%",
    borderRadius: 9999,
    backgroundColor: "currentColor",
  };

  return (
    <span aria-hidden="true" className="relative block h-[14px] w-[22px]">
      <motion.span
        style={{ ...shared, top: 0 }}
        animate={
          open
            ? { y: 6, rotate: 45 }
            : { y: 0, rotate: 0 }
        }
        transition={{
          y: { duration: 0.25, ease: PANEL_EASE, delay: open ? 0 : 0.12 },
          rotate: { duration: 0.3, ease: PANEL_EASE, delay: open ? 0.12 : 0 },
        }}
      />

      <motion.span
        style={{ ...shared, top: 6 }}
        animate={
          open
            ? { opacity: 0, scaleX: 0.3 }
            : { opacity: 1, scaleX: 1 }
        }
        transition={{
          duration: 0.2,
          ease: "easeInOut",
          delay: open ? 0.05 : 0.18,
        }}
      />

      <motion.span
        style={{ ...shared, top: 12 }}
        animate={
          open
            ? { y: -6, rotate: -45 }
            : { y: 0, rotate: 0 }
        }
        transition={{
          y: { duration: 0.25, ease: PANEL_EASE, delay: open ? 0 : 0.12 },
          rotate: { duration: 0.3, ease: PANEL_EASE, delay: open ? 0.12 : 0 },
        }}
      />
    </span>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, animate } from "framer-motion";
import { CURTAIN_EASE, PreloaderStage } from "@/components/PreloaderStage";
import { isBrandLogoReady } from "@/lib/brand-logo";

/**
 * The intro runs only on a full load of the home page, once per browser
 * session, and never for reduced-motion visitors.
 *
 * It is a fixed timer, not a measure of loading: the page behind it is ready
 * in about a second. At 4.6s plus a 0.8s exit on every route it was the
 * slowest thing about a first visit, and it stood between a Google visitor
 * and the product page they had clicked on. The timings below keep the full
 * draw-and-fill of the mark at a pace that reads as a brand moment rather
 * than a wait.
 */
const INTRO_PATH = "/";
/** One full draw-and-fill of the mark. */
const LOGO_SECONDS = 1.6;
/** When the overlay starts to lift: the fill finishes at 76% of the logo
 *  cycle (~1.2s) and the settle pulse by 90% (~1.45s). */
const HOLD_MS = 1700;
const SESSION_KEY = "vx-intro";

/* Runs while the HTML is still being parsed, before the first paint, so a
   skipped intro is hidden by CSS (`html[data-intro="skip"] .vx-preloader` in
   globals.css) instead of flashing up until React hydrates. Recording the
   visit here rather than after the intro means a refresh part-way through
   also skips it. */
const SKIP_SCRIPT = `try{var d=document.documentElement;if(sessionStorage.getItem("${SESSION_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="skip"}else{sessionStorage.setItem("${SESSION_KEY}","1")}}catch(e){}`;

export function Preloader() {
  const pathname = usePathname();
  /* Decided once, on the first render: the layout persists across client-side
     navigation, so a later click through to "/" must not replay the intro. */
  const [isLoading, setIsLoading] = useState(() => pathname === INTRO_PATH);
  const [logoReady, setLogoReady] = useState(isBrandLogoReady);
  const [progress, setProgress] = useState(0);

  const handleLogoReady = useCallback(() => setLogoReady(true), []);

  useEffect(() => {
    if (!isLoading) return;

    /* Already hidden by CSS before the first paint; just unmount it. */
    if (document.documentElement.dataset.intro === "skip") {
      const timer = setTimeout(() => setIsLoading(false), 0);
      return () => clearTimeout(timer);
    }

    document.body.style.overflow = "hidden";

    if (!logoReady) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    const controls = animate(0, 100, {
      duration: LOGO_SECONDS - 0.1,
      ease: "easeOut",
      onUpdate: (value) => setProgress(Math.round(value)),
    });

    const timer = setTimeout(() => setIsLoading(false), HOLD_MS);

    return () => {
      controls.stop();
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [isLoading, logoReady]);

  return (
    <>
      {isLoading && (
        /* The guide's pattern for an inline script in a Client Component:
           executable in the server HTML, inert text on the client, so React
           neither re-runs it nor warns about rendering a <script>. */
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: SKIP_SCRIPT }}
        />
      )}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            exit={{
              y: "-100%",
              transition: { duration: 0.6, ease: CURTAIN_EASE },
            }}
            className="vx-preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[color:var(--brand-ink)] overflow-hidden"
          >
            <PreloaderStage
              progress={progress}
              logoDuration={LOGO_SECONDS}
              animateReady={logoReady}
              onLogoReady={handleLogoReady}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

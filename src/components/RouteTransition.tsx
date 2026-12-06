"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { isBrandLogoReady, preloadBrandLogo } from "@/lib/brand-logo";
import { sendCollect } from "@/lib/collect";
import { CURTAIN_EASE, PreloaderStage } from "@/components/PreloaderStage";

type Phase = "entering" | "ready" | "exiting";
type Trigger = "link" | "popstate" | "programmatic";

interface TransitionState {
  id: number;
  phase: Phase;
  startedAt: number;
}

interface PendingNav {
  id: number;
  fromPath: string;
  toPath: string;
  trigger: Trigger;
  clickAt: number;
  animStartedAt: number;
  committedLoadMs: number | null;
  logoReady: boolean;
  reported: boolean;
}

const ENTER_SECONDS = 0.42;
const EXIT_SECONDS = 0.52;
const MIN_HOLD_MS = 720;
const REDUCED_HOLD_MS = 120;
const READY_LOCK_MS = 90;
const SAFETY_TIMEOUT_MS = 8000;

function normalizePath(raw: string): string {
  if (!raw || raw === "/") return "/";
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

function connectionType(): string | null {
  if (typeof navigator === "undefined") return null;
  const nav = navigator as Navigator & {
    connection?: { effectiveType?: string };
  };
  return nav.connection?.effectiveType ?? null;
}

/**
 * Page-to-page curtain transition derived directly from `Preloader`:
 * pre-decodes `/assets/valnex-logo.webp` ahead of navigation and ensures the
 * logo has finished loading and decoding before starting the curtain or emblem
 * animation. Triggers only when routing between distinct pathnames and logs
 * lightweight load telemetry to `/api/collect`.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const [progress, setProgress] = useState(0);

  const settledPathRef = useRef<string>(normalizePath(pathname));
  const seqRef = useRef(0);
  const pendingRef = useRef<PendingNav | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearScheduled = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const emitTelemetry = useCallback(
    (
      id: number,
      fromPath: string,
      toPath: string,
      trigger: Trigger,
      loadMs: number,
      transitionMs: number,
    ) => {
      if (!pendingRef.current || pendingRef.current.id !== id) return;
      if (pendingRef.current.reported) return;
      pendingRef.current.reported = true;

      sendCollect({
        type: "route_transition",
        path: toPath,
        durationMs: loadMs,
        viewportW: window.innerWidth,
        props: {
          from_path: fromPath,
          to_path: toPath,
          trigger,
          load_ms: loadMs,
          transition_ms: transitionMs,
          viewport_h: window.innerHeight,
          reduced_motion: Boolean(reduceMotion),
          connection: connectionType(),
        },
      });
    },
    [reduceMotion],
  );

  const scheduleFinish = useCallback(
    (
      id: number,
      fromPath: string,
      toPath: string,
      trigger: Trigger,
      animStartedAt: number,
      loadMs: number,
    ) => {
      const minHold = reduceMotion ? REDUCED_HOLD_MS : MIN_HOLD_MS;
      const elapsed = Math.max(0, performance.now() - animStartedAt);
      const remaining = Math.max(0, minHold - elapsed);

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (!pendingRef.current || pendingRef.current.id !== id) return;

          const holdTimer = window.setTimeout(() => {
            if (!pendingRef.current || pendingRef.current.id !== id) return;
            const totalMs = Math.round(
              performance.now() - pendingRef.current.clickAt,
            );
            emitTelemetry(id, fromPath, toPath, trigger, loadMs, totalMs);
            setProgress(100);
            setTransition((prev) =>
              prev && prev.id === id ? { ...prev, phase: "ready" } : prev,
            );

            const exitTimer = window.setTimeout(() => {
              if (!pendingRef.current || pendingRef.current.id !== id) return;
              setTransition((prev) =>
                prev && prev.id === id ? { ...prev, phase: "exiting" } : prev,
              );

              const clearTimer = window.setTimeout(() => {
                if (pendingRef.current?.id === id) {
                  pendingRef.current = null;
                }
                setTransition((prev) => (prev && prev.id === id ? null : prev));
              }, reduceMotion ? 160 : EXIT_SECONDS * 1000);
              timersRef.current.push(clearTimer);
            }, reduceMotion ? 30 : READY_LOCK_MS);
            timersRef.current.push(exitTimer);
          }, remaining);
          timersRef.current.push(holdTimer);
        });
      });
    },
    [emitTelemetry, reduceMotion],
  );

  useEffect(() => {
    /* Warm and decode the emblem in memory right when any route mounts. */
    void preloadBrandLogo();

    const startCurtain = (
      fromPath: string,
      toPath: string,
      trigger: Trigger,
    ) => {
      clearScheduled();
      const id = ++seqRef.current;
      const clickAt = performance.now();

      const pending: PendingNav = {
        id,
        fromPath,
        toPath,
        trigger,
        clickAt,
        animStartedAt: 0,
        committedLoadMs: null,
        logoReady: false,
        reported: false,
      };
      pendingRef.current = pending;

      const safetyId = window.setTimeout(() => {
        if (!pendingRef.current || pendingRef.current.id !== id) return;
        pendingRef.current = null;
        setTransition((prev) =>
          prev && prev.id === id ? { ...prev, phase: "exiting" } : prev,
        );
        const dropId = window.setTimeout(() => {
          setTransition((prev) => (prev && prev.id === id ? null : prev));
        }, EXIT_SECONDS * 1000);
        timersRef.current.push(dropId);
      }, SAFETY_TIMEOUT_MS);
      timersRef.current.push(safetyId);

      const beginAnimation = () => {
        if (!pendingRef.current || pendingRef.current.id !== id) return;
        const startedAt = performance.now();
        pending.logoReady = true;
        pending.animStartedAt = startedAt;
        setProgress(0);
        setTransition({ id, phase: "entering", startedAt });

        if (pending.committedLoadMs !== null) {
          scheduleFinish(
            id,
            fromPath,
            toPath,
            trigger,
            startedAt,
            pending.committedLoadMs,
          );
        }
      };

      /* Load & decode the logo before starting any transition animation. */
      if (isBrandLogoReady()) {
        beginAnimation();
      } else {
        void preloadBrandLogo().then(beginAnimation);
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as Element | null)?.closest(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.dataset.noTransition === "true") return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (
        url.pathname.startsWith("/api/") ||
        url.pathname.startsWith("/go/") ||
        url.pathname.toLowerCase().endsWith(".pdf")
      ) {
        return;
      }

      const fromPath = settledPathRef.current;
      const toPath = normalizePath(url.pathname);
      if (toPath === fromPath) return;

      startCurtain(fromPath, toPath, "link");
    };

    const handlePopState = () => {
      const fromPath = settledPathRef.current;
      const toPath = normalizePath(window.location.pathname);
      if (toPath === fromPath) return;
      startCurtain(fromPath, toPath, "popstate");
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      clearScheduled();
    };
  }, [clearScheduled, scheduleFinish]);

  useEffect(() => {
    const nextPath = normalizePath(pathname);
    const prevPath = settledPathRef.current;

    if (nextPath === prevPath) return;
    settledPathRef.current = nextPath;

    const active = pendingRef.current;
    if (active && active.toPath === nextPath) {
      const loadMs = Math.max(1, Math.round(performance.now() - active.clickAt));
      if (!active.logoReady) {
        active.committedLoadMs = loadMs;
        return;
      }
      scheduleFinish(
        active.id,
        active.fromPath,
        active.toPath,
        active.trigger,
        active.animStartedAt,
        loadMs,
      );
      return;
    }

    const id = ++seqRef.current;
    const clickAt = performance.now();
    const pending: PendingNav = {
      id,
      fromPath: prevPath,
      toPath: nextPath,
      trigger: "programmatic",
      clickAt,
      animStartedAt: clickAt,
      committedLoadMs: 1,
      logoReady: false,
      reported: false,
    };
    pendingRef.current = pending;

    void preloadBrandLogo().then(() => {
      if (!pendingRef.current || pendingRef.current.id !== id) return;
      const startedAt = performance.now();
      pending.logoReady = true;
      pending.animStartedAt = startedAt;
      setProgress(0);
      setTransition({ id, phase: "entering", startedAt });
      scheduleFinish(id, prevPath, nextPath, "programmatic", startedAt, 1);
    });
  }, [pathname, scheduleFinish]);

  useEffect(() => {
    if (!transition || transition.phase !== "entering") return;

    let raf = 0;
    const tick = () => {
      const elapsed = performance.now() - transition.startedAt;
      const pct = Math.min(92, Math.round(92 * (1 - Math.exp(-elapsed / 320))));
      setProgress(pct);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [transition]);

  const isExiting = transition?.phase === "exiting";

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key={transition.id}
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
          animate={
            reduceMotion
              ? { opacity: isExiting ? 0 : 1 }
              : {
                  y: isExiting ? "-100%" : "0%",
                  transition: {
                    duration: isExiting ? EXIT_SECONDS : ENTER_SECONDS,
                    ease: CURTAIN_EASE,
                  },
                }
          }
          exit={{ opacity: 0, transition: { duration: 0.12 } }}
          className={`fixed inset-0 z-[9500] flex flex-col items-center justify-center overflow-hidden bg-[color:var(--brand-ink)] ${
            isExiting ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <PreloaderStage
            progress={progress}
            logoDuration={0.9}
            wordmarkDelay={0.12}
            barDelay={0.16}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

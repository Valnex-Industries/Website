"use client";

import { motion } from "framer-motion";
import LogoAnimation from "@/components/LogoAnimation";

export const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;

interface PreloaderStageProps {
  progress: number;
  logoDuration?: number;
  wordmarkDelay?: number;
  barDelay?: number;
  animateReady?: boolean;
  onLogoReady?: () => void;
}

/**
 * Shared brand loader presentation used by both the first-visit `Preloader`
 * and page-to-page `RouteTransition` so the site keeps one consistent visual
 * identity across initial entry and client-side navigation.
 */
export function PreloaderStage({
  progress,
  logoDuration = 1.6,
  wordmarkDelay = 0.3,
  barDelay = 0.5,
  animateReady = true,
  onLogoReady,
}: PreloaderStageProps) {
  return (
    <div className="flex flex-col items-center pointer-events-none">
      <div className="w-[min(52vw,220px)] aspect-square">
        <LogoAnimation
          logoColor="#F6F7F9"
          background="#02102e"
          duration={logoDuration}
          loop={false}
          showHint={false}
          size="100%"
          onReady={onLogoReady}
        />
      </div>

      {/* A <p>, not an <h1>: avoids introducing a duplicate H1 ahead of the page heading. */}
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={animateReady ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ duration: 0.7, ease: CURTAIN_EASE, delay: wordmarkDelay }}
        className="mt-7 flex flex-col items-center font-orbitron text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black leading-[1.25] text-white uppercase tracking-[0.2em] text-center sm:mt-9"
      >
        <span className="pl-[0.2em]">Valnex Industries</span>
        <span className="mt-2 pl-[0.28em] text-xs sm:text-sm md:text-base font-bold tracking-[0.28em] text-white">
          Private Limited
        </span>
        <span className="mt-2.5 pl-[0.12em] text-[10px] sm:text-xs font-bold tracking-[0.14em] text-[#f97316]">
          Quality &middot; Excellence &middot; Commitment
        </span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={animateReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: barDelay }}
        className="mt-5 font-orbitron text-sm md:text-base font-bold text-white/60 tracking-widest tabular-nums"
      >
        {progress}%
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={animateReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: barDelay }}
        className="mt-4 w-[min(60vw,240px)] md:w-[280px] h-[2px] bg-white/10 relative overflow-hidden rounded-full"
      >
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
          className="absolute inset-y-0 left-0 w-1/2 bg-white/50 rounded-full"
        />
      </motion.div>
    </div>
  );
}

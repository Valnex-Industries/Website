"use client";

import { Fragment } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/utils/cn";

/**
 * Number of copies rendered in the track. Translating the track by
 * -(100 / COPIES)% moves it by exactly one copy, so the loop is seamless.
 */
const COPIES = 4;

interface MarqueeProps {
  text: string;
  /**
   * Shared 0 → 1 loop driver. Two marquees fed the same MotionValue stay
   * pixel-perfectly in sync, which is what lets the outline track inside the
   * video sit exactly on top of the filled track behind it.
   */
  progress: MotionValue<number>;
  outline?: boolean;
  stroke?: string;
  className?: string;
  /** Trailing gap between copies. */
  gap?: string;
}

/**
 * Parse a CSS `-webkit-text-stroke` value like `"1.5px rgba(255,255,255,0.92)"`
 * into numeric pixel stroke width and color so the custom SVG `Q` matches the
 * surrounding outlined letters inside the video frame.
 */
function parseStroke(stroke: string): { width: number; color: string } {
  const match = stroke.trim().match(/^([\d.]+)px\s+(.+)$/i);
  if (!match) {
    return { width: 1.5, color: "rgba(255,255,255,0.92)" };
  }
  return {
    width: Number.parseFloat(match[1]) || 1.5,
    color: match[2].trim(),
  };
}

/**
 * Unified Orbitron-proportioned uppercase Q glyph.
 *
 * Orbitron's built-in `Q` disconnects its tail from the `O` ring, so when
 * outlined with `-webkit-text-stroke` inside the hero video frame it splits into
 * two separate shapes resembling `O` + `.`. Rendering both the filled and
 * outlined marquees with this single continuous vector contour keeps `Q` intact
 * and pixel-locked across the video window boundary.
 */
function MarqueeLetterQ({
  outline,
  strokeWidth,
  strokeColor,
}: {
  outline: boolean;
  strokeWidth: number;
  strokeColor: string;
}) {
  return (
    <svg
      viewBox="0 0 840 820"
      aria-hidden="true"
      className="inline-block shrink-0 mr-[0.02em]"
      style={{
        height: "0.91em",
        width: "auto",
        verticalAlign: "-0.142em",
        overflow: "visible",
      }}
    >
      <path
        fillRule="evenodd"
        fill={outline ? "transparent" : "currentColor"}
        stroke={outline ? strokeColor : "none"}
        strokeWidth={outline ? strokeWidth : 0}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        d={[
          /* Outer silhouette (ring + integrated 45° diagonal tail) */
          "M 140 20",
          "L 620 20",
          "Q 740 20 740 140",
          "L 740 580",
          "L 820 660",
          "L 700 780",
          "L 620 700",
          "L 140 700",
          "Q 20 700 20 580",
          "L 20 140",
          "Q 20 20 140 20",
          "Z",
          /* Inner counter (single hole with integrated diagonal tail notch) */
          "M 215 185",
          "Q 185 185 185 215",
          "L 185 505",
          "Q 185 535 215 535",
          "L 455 535",
          "L 385 465",
          "L 505 345",
          "L 575 415",
          "L 575 215",
          "Q 575 185 545 185",
          "Z",
        ].join(" ")}
      />
    </svg>
  );
}

export function Marquee({
  text,
  progress,
  outline = false,
  stroke = "1.5px rgba(255,255,255,0.92)",
  className,
  gap = "4vw",
}: MarqueeProps) {
  const x = useTransform(progress, (v) => `${-(v * (100 / COPIES))}%`);
  const parsedStroke = parseStroke(stroke);
  const segments = text.split(/([Qq])/g);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex w-full select-none overflow-hidden whitespace-nowrap pointer-events-none",
        className,
      )}
    >
      <motion.div className="flex shrink-0 will-change-transform" style={{ x }}>
        {Array.from({ length: COPIES }, (_, i) => (
          <span
            key={i}
            className="shrink-0 whitespace-nowrap"
            style={{
              paddingRight: gap,
              ...(outline
                ? { color: "transparent", WebkitTextStroke: stroke }
                : null),
            }}
          >
            {segments.map((part, idx) =>
              part === "Q" || part === "q" ? (
                <MarqueeLetterQ
                  key={idx}
                  outline={outline}
                  strokeWidth={parsedStroke.width}
                  strokeColor={parsedStroke.color}
                />
              ) : (
                <Fragment key={idx}>{part}</Fragment>
              ),
            )}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

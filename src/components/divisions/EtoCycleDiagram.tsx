"use client";

import { useState } from "react";
import { ETO_CYCLE_MODES, ETO_CYCLE_STAGES } from "@/lib/divisions";
import { cn } from "@/utils/cn";

export function EtoCycleDiagram() {
  const [activeStage, setActiveStage] = useState(0);
  const [selectedMode, setSelectedMode] = useState<"warm" | "cold">("warm");

  const currentStage = ETO_CYCLE_STAGES[activeStage] ?? ETO_CYCLE_STAGES[0];
  const currentMode =
    ETO_CYCLE_MODES.find((mode) => mode.id === selectedMode) ??
    ETO_CYCLE_MODES[0];

  return (
    <div className="space-y-8">
      {/* Mode selector: Warm 55 °C vs Cold 38 °C */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow text-[#f97316]">Pre-Programmed Cycles</span>
          <p className="mt-2 max-w-xl text-sm font-light leading-relaxed text-white/70">
            Select either pre-programmed temperature cycle from the touch
            display; all six stages execute sequentially with live stage,
            temperature, door, and elapsed-time readout.
          </p>
        </div>

        <div
          className="inline-flex shrink-0 rounded-full border border-white/15 bg-white/5 p-1"
          role="group"
          aria-label="Select ETO cycle temperature mode"
        >
          {ETO_CYCLE_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setSelectedMode(mode.id)}
              className={cn(
                "min-h-[44px] rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors active:scale-[0.98]",
                selectedMode === mode.id
                  ? "bg-[#f97316] text-white"
                  : "text-white/70 hover:text-white",
              )}
            >
              {mode.label} ({mode.temp})
            </button>
          ))}
        </div>
      </div>

      {/* 12-col split: 6 stage buttons on left, detail sheet on right */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {ETO_CYCLE_STAGES.map((stage, index) => {
            const isActive = index === activeStage;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStage(index)}
                aria-pressed={isActive}
                className={cn(
                  "flex min-h-[56px] w-full items-start gap-4 px-3 py-4 text-left transition-colors active:scale-[0.99] sm:items-center sm:px-4",
                  isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]",
                )}
              >
                <span
                  className={cn(
                    "font-orbitron mt-0.5 shrink-0 text-xs font-bold tracking-[0.18em] sm:mt-0",
                    isActive ? "text-[#f97316]" : "text-white/40",
                  )}
                >
                  {stage.step}
                </span>
                <span className="flex-1 text-sm font-bold tracking-tight text-white sm:text-base">
                  {stage.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-orbitron text-[10px] font-bold uppercase tracking-[0.16em]",
                    isActive ? "text-[#f97316]" : "text-white/30",
                  )}
                >
                  {isActive ? "Active" : "Inspect"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="border border-[color:var(--brand-blue)]/15 bg-[#f8f9fa] shadow-2xl shadow-black/20">
            <div aria-hidden="true" className="h-1 bg-[#f97316]" />
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <span className="font-orbitron text-[11px] font-bold uppercase tracking-[0.2em] text-[#f97316]">
                  Stage {currentStage.step} of 06
                </span>
                <h3 className="mt-2 text-xl font-black tracking-tight text-[color:var(--brand-ink)]">
                  {currentStage.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[color:var(--brand-ink)]/75">
                  {currentStage.detail}
                </p>
              </div>

              <div className="border-t border-[color:var(--brand-blue)]/10 pt-5">
                <span className="eyebrow text-[color:var(--brand-blue)]">
                  Selected Profile: {currentMode.label}, {currentMode.temp}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--brand-ink)]/70">
                  {currentMode.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

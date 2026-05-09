"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

const fallbackBars = [
  32, 48, 24, 64, 38, 82, 42, 70, 52, 34, 76, 46, 58, 88, 44, 62,
  30, 72, 40, 56, 80, 36, 66, 50, 90, 44, 60, 28, 74, 54, 38, 84,
  46, 68, 34, 78, 52, 96, 44, 58, 86, 40, 72, 30, 64, 48, 82, 36,
  60, 92, 42, 76, 50, 68, 28, 74, 56, 88, 38, 70, 46, 80, 34, 62,
];

export function Waveform({
  active = true,
  className,
  progress = 0,
  peaks,
}: {
  active?: boolean;
  className?: string;
  progress?: number;
  audioUrl?: string;
  peaks?: number[];
}) {
  const clampedProgress = Math.min(1, Math.max(0, progress));
  const bars = useMemo(() => normalizePeaks(peaks), [peaks]);
  const activeBars = Math.round(bars.length * clampedProgress);

  return (
    <div className={cn("relative flex h-24 w-full items-center gap-1 overflow-hidden rounded-xl border border-cyber-border bg-cyber-bg/70 px-4", className)}>
      {active ? <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyber-purple/20 to-cyber-cyan/10 transition-[width] duration-200" style={{ width: `${Math.max(12, clampedProgress * 100)}%` }} /> : null}
      {active ? <div className="absolute inset-y-0 w-1/4 bg-cyber-cyan/10 blur-xl animate-scan" /> : null}
      {bars.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className={cn(
            "relative z-10 min-w-0 flex-1 rounded-full transition-colors",
            active && index <= activeBars ? "bg-cyber-cyan shadow-[0_0_14px_rgba(49,230,255,0.35)]" : "bg-cyber-border",
          )}
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  );
}

function normalizePeaks(peaks?: number[]) {
  if (!peaks?.length) {
    return fallbackBars;
  }
  return peaks.map((peak) => Math.min(100, Math.max(12, Math.round(peak))));
}

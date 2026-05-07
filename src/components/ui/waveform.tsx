"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";

const fallbackBars = [
  32, 48, 24, 64, 38, 82, 42, 70, 52, 34, 76, 46, 58, 88, 44, 62,
  30, 72, 40, 56, 80, 36, 66, 50, 90, 44, 60, 28, 74, 54, 38, 84,
  46, 68, 34, 78, 52, 96, 44, 58, 86, 40, 72, 30, 64, 48, 82, 36,
  60, 92, 42, 76, 50, 68, 28, 74, 56, 88, 38, 70, 46, 80, 34, 62,
];

export function Waveform({ active = true, className, progress = 0, audioUrl }: { active?: boolean; className?: string; progress?: number; audioUrl?: string }) {
  const [decodedBars, setDecodedBars] = useState<number[] | null>(null);
  const clampedProgress = Math.min(1, Math.max(0, progress));
  const bars = useMemo(() => decodedBars ?? fallbackBars, [decodedBars]);
  const activeBars = Math.round(bars.length * clampedProgress);

  useEffect(() => {
    if (!audioUrl) {
      setDecodedBars(null);
      return;
    }
    let cancelled = false;
    const decodeWaveform = async () => {
      try {
        const response = await fetch(audioUrl);
        const arrayBuffer = await response.arrayBuffer();
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        const audioContext = new AudioContextClass();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer.slice(0));
        const channelData = audioBuffer.getChannelData(0);
        const nextBars = sampleWaveform(channelData, fallbackBars.length);
        await audioContext.close();
        if (!cancelled) setDecodedBars(nextBars);
      } catch {
        if (!cancelled) setDecodedBars(null);
      }
    };
    void decodeWaveform();
    return () => {
      cancelled = true;
    };
  }, [audioUrl]);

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

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

function sampleWaveform(channelData: Float32Array, sampleCount: number) {
  const blockSize = Math.max(1, Math.floor(channelData.length / sampleCount));
  const amplitudes = Array.from({ length: sampleCount }, (_, index) => {
    const start = index * blockSize;
    let sum = 0;
    for (let offset = 0; offset < blockSize && start + offset < channelData.length; offset += 1) {
      sum += Math.abs(channelData[start + offset]);
    }
    return sum / blockSize;
  });
  const max = Math.max(...amplitudes, 0.001);
  return amplitudes.map((amplitude) => Math.max(12, Math.round((amplitude / max) * 100)));
}

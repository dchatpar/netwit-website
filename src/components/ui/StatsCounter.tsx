"use client";

import { useCountUp } from "@/hooks/useCountUp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface StatsCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  decimals?: number;
  className?: string;
}

export function StatsCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  decimals = 0,
  className,
}: StatsCounterProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.3,
  });

  const { count } = useCountUp({
    end: value,
    delay: isVisible ? 0 : 500,
    decimals,
    duration: 2000,
  });

  return (
    <div
      ref={ref}
      className={cn(
        "text-center p-6 transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className
      )}
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 font-[var(--font-syne)]">
        <span className="text-blue-600">{prefix}</span>
        <span>{isVisible ? Math.floor(count * Math.pow(10, decimals)) / Math.pow(10, decimals) : "0"}</span>
        <span className="text-cyan-600">{suffix}</span>
      </div>
      <div className="mt-2 text-sm text-slate-500 uppercase tracking-wider font-mono">
        {label}
      </div>
    </div>
  );
}

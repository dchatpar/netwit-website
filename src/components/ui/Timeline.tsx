"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface TimelineStep {
  step: number;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface TimelineProps {
  steps: TimelineStep[];
  className?: string;
}

export function Timeline({ steps, className }: TimelineProps) {
  return (
    <div className={cn("relative", className)} role="list">
      {/* Vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-cyan-500 to-transparent hidden md:block" />

      {/* Mobile vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-cyan-500 to-transparent md:hidden" />

      <div className="space-y-12 md:space-y-0">
        {steps.map((item, index) => (
          <TimelineItem
            key={item.step}
            step={item}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  step: TimelineStep;
  index: number;
}

function TimelineItem({ step, index }: TimelineItemProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.2,
  });

  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      role="listitem"
      className={cn(
        "relative md:grid md:grid-cols-2 md:gap-8",
        !isEven && "md:flex-row-reverse",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        "transition-all duration-700 ease-out"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Content */}
      <div
        className={cn(
          "mb-8 md:mb-0",
          isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
        )}
      >
        <div
          className={cn(
            "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 mb-4",
            isEven ? "md:justify-end" : "md:justify-start"
          )}
        >
          <span className="font-mono text-xs text-blue-600">
            Step {step.step}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          {step.title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {step.description}
        </p>
      </div>

      {/* Node */}
      <div
        className={cn(
          "absolute left-4 md:left-1/2 top-0 transform -translate-x-1/2",
          "flex items-center justify-center"
        )}
      >
        <div
          className={cn(
            "w-8 h-8 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center",
            "transition-all duration-300",
            isVisible && "border-cyan-500 shadow-[0_0_20px_rgba(0,163,204,0.5)]"
          )}
        >
          <div
            className={cn(
              "w-3 h-3 rounded-full bg-blue-600",
              isVisible && "bg-cyan-500"
            )}
          />
        </div>
      </div>

      {/* Spacer for alternating layout */}
      <div className="hidden md:block" />
    </div>
  );
}

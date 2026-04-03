"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface GlowBorderProps {
  children: React.ReactNode;
  className?: string;
  animated?: boolean;
  colors?: string[];
  hover?: boolean;
}

export function GlowBorder({
  children,
  className,
  animated = true,
  colors = ["#0057FF", "#00A3CC", "#7C3AED"],
  hover = true,
}: GlowBorderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn("relative group", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow border layer */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500",
          (hover || isHovered) && "opacity-100"
        )}
        style={{
          background: `linear-gradient(135deg, ${colors.join(", ")})`,
          padding: "1px",
          mask: "linear-gradient(#fff 0 0) content-box",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#fff 0 0) content-box",
          WebkitMaskComposite: "exclude",
          filter: animated ? "blur(4px)" : "none",
        }}
      />
      
      {/* Animated glow effect */}
      {animated && (
        <div
          className={cn(
            "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500",
            (hover || isHovered) && "opacity-50"
          )}
          style={{
            background: `linear-gradient(135deg, ${colors.join(", ")})`,
            filter: "blur(20px)",
            transform: "scale(1.1)",
            zIndex: -1,
          }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10 bg-white rounded-2xl">
        {children}
      </div>
    </div>
  );
}

// Animated gradient text
interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animated?: boolean;
}

export function GradientText({
  children,
  className,
  colors = ["#0057FF", "#00A3CC"],
  animated = false,
}: GradientTextProps) {
  return (
    <span
      className={cn(
        "bg-clip-text text-transparent",
        animated && "animate-gradient",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(135deg, ${colors.join(", ")})`,
        WebkitTextFillColor: "transparent",
      }}
    >
      {children}
    </span>
  );
}

// Pulse animation for badges
interface PulseBadgeProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export function PulseBadge({
  children,
  className,
  color = "#0057FF",
}: PulseBadgeProps) {
  return (
    <span className={cn("relative inline-flex items-center gap-2", className)}>
      <span
        className="relative flex h-2 w-2"
      >
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: color }}
        />
        <span
          className="relative inline-flex rounded-full h-2 w-2"
          style={{ backgroundColor: color }}
        />
      </span>
      {children}
    </span>
  );
}

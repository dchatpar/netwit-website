"use client";

import { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  strength?: number;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  className,
  variant = "primary",
  size = "md",
  strength = 0.3,
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      buttonRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = "translate(0, 0)";
      setIsHovered(false);
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const baseStyles =
    "relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-[0.34,1.56,0.64,1]";

  const variants = {
    primary:
      "bg-[#0057FF] text-white hover:bg-[#3D8BFF] hover:shadow-[0_10px_40px_rgba(0,87,255,0.25)]",
    outline:
      "bg-transparent text-[#0F172A] border-2 border-slate-300 hover:border-[#0057FF] hover:bg-[#0057FF]/5",
    ghost:
      "bg-transparent text-[#0F172A] hover:bg-slate-100",
  };

  const sizes = {
    sm: "text-sm px-4 py-2 rounded-full",
    md: "text-base px-6 py-3 rounded-full",
    lg: "text-lg px-8 py-4 rounded-full",
  };

  return (
    <div
      ref={buttonRef}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        "magnetic-button",
        isHovered && "shadow-lg",
        className
      )}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
    >
      {/* Glow effect on hover */}
      <div
        className={cn(
          "absolute inset-0 rounded-inherit opacity-0 transition-opacity duration-300 pointer-events-none",
          isHovered && "opacity-100"
        )}
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(0, 87, 255, 0.15), transparent 70%)`,
        }}
      />
      
      {/* Inner content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      
      {/* Shine effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-inherit overflow-hidden pointer-events-none",
          "before:absolute before:top-0 before:-left-full before:w-full before:h-full",
          "before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
          "before:transform before:skew-x-[-20deg]",
          isHovered && "before:animate-[shine_0.6s_ease-out]"
        )}
      />
      
      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
      `}</style>
    </div>
  );
}

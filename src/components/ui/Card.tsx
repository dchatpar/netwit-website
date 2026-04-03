"use client";

import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "glow";
  hover?: boolean;
  tilt?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "glass", hover = true, tilt = false, children, ...props }, ref) => {
    const variants = {
      default: "bg-white border border-slate-200",
      glass:
        "bg-white/90 backdrop-blur-[20px] border border-slate-200/50 shadow-sm",
      glow: "bg-white border border-[rgba(0,87,255,0.3)] shadow-[0_0_20px_rgba(0,87,255,0.1)]",
    };

    const hoverStyles =
      hover &&
      "transition-all duration-300 hover:shadow-lg hover:border-slate-300 hover:-translate-y-0.5";

    const tiltStyles =
      tilt &&
      "transform transition-transform duration-300 ease-out perspective-[1000px] [&:hover>*:first-child]:rotate-x-[8deg] [&:hover>*:first-child]:rotate-y-[8deg]";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-3xl overflow-hidden",
          variants[variant],
          hoverStyles,
          tiltStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props}>
      {children}
    </div>
  )
);

CardContent.displayName = "CardContent";

const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pb-0", className)} {...props}>
      {children}
    </div>
  )
);

CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h3 ref={ref} className={cn("text-xl font-semibold text-slate-900 font-[var(--font-syne)]", className)} {...props}>
      {children}
    </h3>
  )
);

CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p ref={ref} className={cn("mt-2 text-sm text-slate-600", className)} {...props}>
      {children}
    </p>
  )
);

CardDescription.displayName = "CardDescription";

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0 flex items-center gap-4", className)} {...props}>
      {children}
    </div>
  )
);

CardFooter.displayName = "CardFooter";

export { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter };

"use client";

import { cn } from "@/lib/utils";
import { forwardRef, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg" | "xl";
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      icon,
      iconPosition = "right",
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-[0.34,1.56,0.64,1] disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057FF] focus-visible:ring-offset-2";

    const variants = {
      primary:
        "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_rgba(0,87,255,0.3)] active:translate-y-0",
      outline:
        "bg-transparent text-[#0F172A] border-2 border-slate-300 hover:border-blue-600 hover:bg-blue-50/50 active:bg-blue-100",
      ghost:
        "bg-transparent text-[#0F172A] hover:bg-slate-100 active:bg-slate-200",
      gradient:
        "bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 text-white hover:shadow-[0_10px_50px_rgba(0,87,255,0.4)] hover:-translate-y-0.5 bg-[length:200%_100%] hover:bg-[position:100%_0] active:translate-y-0",
    };

    const sizes = {
      sm: "text-sm px-4 py-2 rounded-full gap-1.5",
      md: "text-base px-6 py-3 rounded-full gap-2",
      lg: "text-lg px-8 py-4 rounded-full gap-2.5",
      xl: "text-xl px-10 py-5 rounded-2xl gap-3",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Loading spinner */}
        {isLoading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && iconPosition === "left" && <span className="flex-shrink-0">{icon}</span>}
            <span>{children}</span>
            {icon && iconPosition === "right" && (
              <span className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                {icon}
              </span>
            )}
          </>
        )}
        
        {/* Shine effect for gradient button */}
        {variant === "gradient" && (
          <span className="absolute inset-0 rounded-inherit overflow-hidden pointer-events-none">
            <span className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform skew-x-[-20deg] animate-[shine_2s_ease-in-out_infinite]" />
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };

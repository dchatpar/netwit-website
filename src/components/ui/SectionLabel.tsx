import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionLabelProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SectionLabel({ className, children, ...props }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs uppercase tracking-[0.15em] text-blue-600 before:content-[''] before:w-[2px] before:h-4 before:bg-blue-600",
        className
      )}
      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
      {...props}
    >
      {children}
    </div>
  );
}

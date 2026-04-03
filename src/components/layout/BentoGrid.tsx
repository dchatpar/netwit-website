"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface BentoGridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4;
  gap?: "sm" | "md" | "lg";
}

export function BentoGrid({
  className,
  cols = 3,
  gap = "md",
  children,
  ...props
}: BentoGridProps) {
  const colsMap = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  const gapMap = {
    sm: "gap-3",
    md: "gap-4",
    lg: "gap-6",
  };

  return (
    <div
      className={cn("grid", colsMap[cols], gapMap[gap], className)}
      {...props}
    >
      {children}
    </div>
  );
}

interface BentoItemProps extends HTMLAttributes<HTMLDivElement> {
  colSpan?: "1" | "2" | "3" | "full";
  rowSpan?: "1" | "2" | "full";
}

export function BentoItem({
  className,
  colSpan = "1",
  rowSpan = "1",
  children,
  ...props
}: BentoItemProps) {
  const colSpanMap = {
    "1": "",
    "2": "md:col-span-2",
    "3": "md:col-span-3 lg:col-span-3",
    "full": "col-span-full",
  };

  const rowSpanMap = {
    "1": "",
    "2": "row-span-2",
    "full": "row-span-full",
  };

  return (
    <div
      className={cn(
        "bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300",
        colSpanMap[colSpan],
        rowSpanMap[rowSpan],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

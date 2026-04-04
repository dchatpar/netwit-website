"use client";

import Link from "next/link";
import { X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useExitIntent } from "@/hooks/useExitIntent";
import { cn } from "@/lib/utils";

interface ExitIntentPopupProps {
  title?: string;
  message?: string;
  ctaText?: string;
  ctaLink?: string;
  enabled?: boolean;
  delay?: number;
}

export function ExitIntentPopup({
  title = "Wait! Before you go...",
  message = "Book a free 60-minute AI audit and discover how much of your business could be running autonomously.",
  ctaText = "Book Your Free Audit",
  ctaLink = "/contact",
  enabled = true,
  delay = 1000,
}: ExitIntentPopupProps) {
  const { showExitIntent, resetExitIntent, hasTriggered } = useExitIntent({
    enabled,
    delay,
  });

  // Don't render if already triggered
  if (hasTriggered && !showExitIntent) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300",
          showExitIntent ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={resetExitIntent}
      />

      {/* Popup */}
      <div
        className={cn(
          "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-lg mx-4 transition-all duration-300",
          showExitIntent
            ? "opacity-100 scale-100"
            : "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Close button */}
          <button
            onClick={resetExitIntent}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            aria-label="Close popup"
          >
            <X className="w-4 h-4 text-slate-600" />
          </button>

          {/* Decorative gradient */}
          <div className="h-2 bg-gradient-to-r from-blue-600 to-cyan-500" />

          {/* Content */}
          <div className="p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>

            <h3 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
              {title}
            </h3>

            <p className="text-slate-600 mb-8 leading-relaxed">
              {message}
            </p>

            <div className="flex flex-col gap-3">
              <Link href={ctaLink} onClick={resetExitIntent}>
                <Button size="lg" className="w-full">
                  {ctaText}
                </Button>
              </Link>
              <button
                onClick={resetExitIntent}
                className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
              >
                No thanks, I&apos;ll pass
              </button>
            </div>
          </div>

          {/* Trust signal */}
          <div className="px-8 pb-6 text-center">
            <p className="text-xs text-slate-400">
              No commitment required. 60-minute session.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

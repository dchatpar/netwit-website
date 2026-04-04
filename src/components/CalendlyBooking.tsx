"use client";

import { useEffect, useState } from "react";
import { X, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalendlyBookingProps {
  url?: string;
  className?: string;
}

export function CalendlyBooking({ url, className }: CalendlyBookingProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const calendlyUrl = url || process.env.NEXT_PUBLIC_CALENDLY_URL;

  useEffect(() => {
    if (!calendlyUrl) return;

    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => setIsLoaded(true);
    document.body.appendChild(script);

    return () => {
      const calendlyScript = document.querySelector(
        'script[src="https://assets.calendly.com/assets/external/widget.js"]'
      );
      if (calendlyScript) {
        calendlyScript.remove();
      }
    };
  }, [calendlyUrl]);

  if (!calendlyUrl) {
    return null;
  }

  return (
    <>
      {/* Booking Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all",
          className
        )}
      >
        <Calendar className="w-5 h-5" />
        Book a Free Audit
      </button>

      {/* Calendly Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="fixed inset-4 z-50 md:inset-10 bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900">
                Schedule Your Free AI Audit
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                aria-label="Close booking"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Calendly Inline Widget */}
            <div className="flex-1 min-h-0">
              {isLoaded ? (
                <div
                  className="calendly-inline-widget"
                  data-url={calendlyUrl}
                  style={{ minWidth: "320px", height: "100%" }}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-slate-600">Loading calendar...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

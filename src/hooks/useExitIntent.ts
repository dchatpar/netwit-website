"use client";

import { useEffect, useState } from "react";

interface UseExitIntentOptions {
  threshold?: number;
  enabled?: boolean;
  delay?: number;
}

export function useExitIntent(options: UseExitIntentOptions = {}) {
  const { threshold = 10, enabled = true, delay = 1000 } = options;
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    if (!enabled || hasTriggered) return;

    let timeoutId: NodeJS.Timeout;

    const handleMouseLeave = (e: MouseEvent) => {
      // Only trigger when moving toward the top of the page
      if (e.clientY <= threshold && !hasTriggered) {
        timeoutId = setTimeout(() => {
          if (!hasTriggered) {
            setShowExitIntent(true);
            setHasTriggered(true);
          }
        }, delay);
      }
    };

    const handleMouseEnter = () => {
      // Cancel the timeout if mouse re-enters
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [threshold, enabled, delay, hasTriggered]);

  const resetExitIntent = () => {
    setShowExitIntent(false);
    setHasTriggered(false);
  };

  return { showExitIntent, resetExitIntent, hasTriggered };
}

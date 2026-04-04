"use client";

import { usePathname } from "next/navigation";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";

export function ExitIntentWrapper() {
  const pathname = usePathname();

  // Don't show exit intent on contact, quote, thank-you, or other conversion pages
  const excludedPaths = ["/contact", "/quote", "/thank-you", "/404"];
  const shouldShow = !excludedPaths.some((path) => pathname.startsWith(path));

  if (!shouldShow) {
    return null;
  }

  return <ExitIntentPopup />;
}

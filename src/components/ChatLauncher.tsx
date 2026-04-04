"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function ChatLauncher() {
  const [isOpen, setIsOpen] = useState(false);

  // Only show if Crisp is configured
  if (!process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID) {
    return null;
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          // Open Crisp chat
          if (typeof window !== "undefined" && window.crisp) {
            window.crisp.push(["do", "chat:show"]);
            window.crisp.push(["do", "chat:open"]);
          }
        }}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300",
          "bg-gradient-to-br from-blue-600 to-cyan-500 hover:shadow-xl hover:scale-105",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        )}
        aria-label="Open chat"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Tooltip */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 px-4 py-2 bg-white rounded-xl shadow-lg border border-slate-200 text-sm text-slate-900",
          "transition-all duration-300",
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <span className="font-medium">Chat with us</span>
        <span className="text-slate-500 ml-1">— we typically reply in minutes</span>
      </div>
    </>
  );
}

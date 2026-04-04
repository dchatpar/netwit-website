"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    crisp: unknown[];
    CRISP_WEBSITE_ID: string;
  }
}

export function ChatWidget() {
  useEffect(() => {
    // Only load in production or when configured
    if (process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID) {
      window.crisp = window.crisp || [];
      window.CRISP_WEBSITE_ID = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;

      const script = document.createElement("script");
      script.src = "https://client.crisp.chat/l.js";
      script.async = true;
      document.head.appendChild(script);

      // Configure Crisp
      window.crisp.push(["set", "website_id", process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID]);
      window.crisp.push(["set", "locale", "en"]);
      window.crisp.push(["set", "chat_maximized", true]);
      window.crisp.push(["set", "powerbar_visible", false]);

      // Hide default launcher - we'll use our own button
      window.crisp.push(["do", "chat:hide"]);

      return () => {
        // Cleanup on unmount
        const crispScript = document.querySelector(
          'script[src="https://client.crisp.chat/l.js"]'
        );
        if (crispScript) {
          crispScript.remove();
        }
      };
    }
  }, []);

  return null;
}

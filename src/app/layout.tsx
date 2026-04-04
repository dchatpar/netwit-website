import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import { ChatWidget } from "@/components/ChatWidget";
import { ChatLauncher } from "@/components/ChatLauncher";
import { ExitIntentWrapper } from "@/components/ExitIntentWrapper";
import {
  OrganizationSchema,
  WebSiteSchema,
  LocalBusinessSchema,
  ServiceSchemaMarkup,
} from "@/components/seo/StructuredData";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0057FF",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://netwit.ca"
  ),
  title: {
    default: "Netwit | Agentic AI Automation Company — Vancouver, Canada",
    template: "%s | Netwit",
  },
  description:
    "Netwit builds intelligent multi-agent automation systems that run your sales, marketing, and operations autonomously. Book your free AI audit today.",
  keywords: [
    "agentic AI automation Vancouver",
    "AI workflow automation Canada",
    "business process automation AI",
    "multi-agent systems",
    "AI SDR agent",
    "marketing automation",
    "AI automation agency",
    "conversational AI",
    "CRM automation",
    "lead generation AI",
    "AI agents for business",
  ],
  authors: [{ name: "Netwit" }],
  creator: "Netwit",
  publisher: "Netwit",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: "Netwit | Agentic AI Automation Company",
    description:
      "Intelligent multi-agent automation systems that run your business autonomously.",
    site: "@netwit",
    creator: "@netwit",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://netwit.ca",
    siteName: "Netwit",
    title: "Netwit | Agentic AI Automation Company — Vancouver, Canada",
    description:
      "Netwit builds intelligent multi-agent automation systems that run your sales, marketing, and operations autonomously.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Netwit - Agentic AI Automation Company in Vancouver, Canada",
      },
    ],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Preconnect to external image domains for performance */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />

        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#0057FF" />

        {/* Structured Data */}
        <OrganizationSchema />
        <WebSiteSchema />
        <LocalBusinessSchema />
        <ServiceSchemaMarkup />
      </head>
      <body
        className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} min-h-screen bg-white text-slate-900 antialiased`}
      >
        {/* Skip to main content link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Background orbs - subtle for light theme */}
        <div className="orb orb-1" aria-hidden="true" />
        <div className="orb orb-2" aria-hidden="true" />
        <div className="orb orb-3" aria-hidden="true" />

        {/* Grid background */}
        <div className="grid-background fixed inset-0 pointer-events-none" aria-hidden="true" />

        {/* Noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Chat Widget */}
        <ChatWidget />
        <ChatLauncher />

        {/* Exit Intent Popup (client-side, path-aware) */}
        <ExitIntentWrapper />

        {/* Main content */}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>

        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const services = [
  { href: "/services/agentic-workflow-design", label: "Agentic Workflow Design" },
  { href: "/services/ai-sales-development", label: "AI Sales Development" },
  { href: "/services/marketing-automation", label: "Marketing Automation" },
  { href: "/services/lead-generation", label: "Lead Generation AI" },
  { href: "/services/conversational-ai", label: "Conversational AI" },
  { href: "/services/managed-ai-ops", label: "Managed AI Ops" },
];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <span className="font-bold text-white font-[var(--font-syne)]">N</span>
              </div>
              <span className="font-semibold text-xl text-slate-900 font-[var(--font-syne)]">
                Netwit
              </span>
            </Link>
            <p className="text-sm text-slate-600 max-w-xs">
              Agentic AI Automation for businesses that want to scale autonomously.
              Your operations. Our agents. Perfect sync.
            </p>

            {/* Contact */}
            <div className="space-y-3">
              <a
                href="mailto:sales@netwit.ca"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Mail size={16} />
                sales@netwit.ca
              </a>
              <a
                href="tel:+16047229996"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Phone size={16} />
                +1 604 722-9996
              </a>
              <div className="flex items-start gap-2 text-sm text-slate-600">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>2628 Granville St<br />Vancouver, BC V6H 3H3</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-semibold text-slate-900 font-[var(--font-syne)] mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-slate-900 font-[var(--font-syne)] mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Global Offices */}
            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-wider text-blue-600 mb-3 font-mono">
                Global Offices
              </h4>
              <div className="space-y-2 text-xs text-slate-600">
                <p>Vancouver, Canada (HQ)</p>
                <p>Dubai, UAE</p>
                <p>Mumbai, India</p>
              </div>
            </div>
          </div>

          {/* CTA Column */}
          <div>
            <h3 className="font-semibold text-slate-900 font-[var(--font-syne)] mb-4">
              Ready to Automate?
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Book a free 60-minute AI audit and discover your automation opportunities.
            </p>
            <Link href="/contact">
              <Button size="sm">
                Book Free Audit
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>

            {/* Trust Badges */}
            <div className="mt-8 flex items-center gap-4">
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <span className="text-xs text-slate-600">Google</span>
                <span className="text-xs text-blue-600 ml-1">Partner</span>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200">
                <span className="text-xs text-slate-600">95%</span>
                <span className="text-xs text-teal-600 ml-1">Retention</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Netwit. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 hover:text-slate-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

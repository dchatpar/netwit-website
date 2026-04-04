"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  Target,
  Zap,
  Database,
  MessageSquare,
  Settings,
  Network,
  Users,
  Building2,
  Stethoscope,
  Scale,
  ShoppingCart,
  Truck,
  Hotel,
  GraduationCap,
  Cloud,
  ArrowRight,
  X,
  ChevronDown,
  Menu,
  FileText,
  BookOpen,
  Image,
  Coins,
  TrendingUp,
  Layers,
  Phone,
  Calendar,
} from "lucide-react";

// ─── Data ───────────────────────────────────────────────────────────────────

const services = [
  { href: "/services/agentic-workflow-design", label: "Agentic Workflow Design", icon: BrainCircuit, desc: "Multi-agent systems that think and decide" },
  { href: "/services/ai-sales-development", label: "AI Sales Development", icon: Target, desc: "AI SDR agents that qualify and nurture" },
  { href: "/services/marketing-automation", label: "Marketing Automation", icon: Zap, desc: "Cross-channel campaigns that run themselves" },
  { href: "/services/lead-generation", label: "Lead Generation", icon: Database, desc: "Qualified leads delivered daily" },
  { href: "/services/conversational-ai", label: "Conversational AI", icon: MessageSquare, desc: "24/7 chat that converts visitors" },
  { href: "/services/crm-automation", label: "CRM Automation", icon: Settings, desc: "Auto CRM updates — zero manual entry" },
  { href: "/services/ai-infrastructure", label: "AI Infrastructure", icon: Network, desc: "API integrations and data pipelines" },
  { href: "/services/managed-ai-ops", label: "Managed AI Ops", icon: Users, desc: "24/7 monitoring and optimization" },
];

const industries = [
  { href: "/industries/real-estate", label: "Real Estate", icon: Building2 },
  { href: "/industries/healthcare", label: "Healthcare", icon: Stethoscope },
  { href: "/industries/legal-immigration", label: "Legal & Immigration", icon: Scale },
  { href: "/industries/ecommerce", label: "eCommerce", icon: ShoppingCart },
  { href: "/industries/logistics", label: "Logistics", icon: Truck },
  { href: "/industries/hospitality", label: "Hospitality", icon: Hotel },
  { href: "/industries/education", label: "Education", icon: GraduationCap },
  { href: "/industries/saas", label: "SaaS", icon: Cloud },
];

const resources = [
  { href: "/blog", label: "Blog", icon: FileText, desc: "AI insights, news & trends" },
  { href: "/resources/whitepapers", label: "Whitepapers", icon: BookOpen, desc: "In-depth research & analysis" },
  { href: "/resources/ebooks", label: "Ebooks", icon: Layers, desc: "Practical guides & playbooks" },
  { href: "/resources/infographics", label: "Infographics", icon: Image, desc: "Visual resources & frameworks" },
  { href: "/grants", label: "Grants & Funding", icon: Coins, desc: "CDAP, IRAP, SR&ED & more" },
];

const quickLinks = [
  { href: "/case-studies", label: "Case Studies" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

// ─── Desktop Mega Menu ────────────────────────────────────────────────────────

function MegaMenu({
  active,
  onClose,
}: {
  active: "services" | "industries" | "resources" | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {active && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 z-50"
          >
            <div className="bg-white border-b border-slate-200 shadow-2xl">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
                {active === "services" && (
                  <div className="grid lg:grid-cols-[1fr_280px] gap-6 lg:gap-8">
                    {/* Services grid */}
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                        Services
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-2 md:gap-3">
                        {services.map((s, i) => (
                          <motion.div
                            key={s.href}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03, duration: 0.2 }}
                          >
                            <Link
                              href={s.href}
                              onClick={onClose}
                              className="group flex items-start gap-2 md:gap-3 p-3 md:p-4 rounded-xl hover:bg-blue-50/60 transition-colors"
                            >
                              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                                <s.icon className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                              </div>
                              <div>
                                <p className="font-medium text-slate-900 text-xs md:text-sm group-hover:text-blue-600 transition-colors">
                                  {s.label}
                                </p>
                                <p className="hidden md:block text-xs text-slate-500 mt-0.5">{s.desc}</p>
                              </div>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    {/* Featured card */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-4 md:p-6 flex flex-col justify-between">
                      <div>
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/20 flex items-center justify-center mb-3 md:mb-4">
                          <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-white" />
                        </div>
                        <h3 className="font-bold text-white text-base md:text-lg font-[family-name:var(--font-syne)] mb-2">
                          Ready to Automate?
                        </h3>
                        <p className="text-blue-100 text-xs md:text-sm">
                          Book a free 60-minute AI audit.
                        </p>
                      </div>
                      <div className="mt-4 md:mt-6">
                        <div className="grid grid-cols-2 gap-2 md:gap-3 mb-3 md:mb-5">
                          <div className="bg-white/15 rounded-lg md:rounded-xl p-2 md:p-3 text-center">
                            <p className="text-xl md:text-2xl font-bold text-white">340%</p>
                            <p className="text-[10px] md:text-xs text-blue-100">Lead Increase</p>
                          </div>
                          <div className="bg-white/15 rounded-lg md:rounded-xl p-2 md:p-3 text-center">
                            <p className="text-xl md:text-2xl font-bold text-white">91%</p>
                            <p className="text-[10px] md:text-xs text-blue-100">No-Show Reduction</p>
                          </div>
                        </div>
                        <Link href="/contact" onClick={onClose}>
                          <Button
                            size="sm"
                            className="w-full bg-white text-blue-600 hover:bg-blue-50 shadow-lg text-xs md:text-sm"
                          >
                            Book Free Audit
                            <ArrowRight className="ml-1 md:ml-2 w-3 h-3 md:w-4 md:h-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {active === "industries" && (
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                      Industries
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
                      {industries.map((ind, i) => (
                        <motion.div
                          key={ind.href}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03, duration: 0.2 }}
                        >
                          <Link
                            href={ind.href}
                            onClick={onClose}
                            className="group flex flex-col items-center gap-2 md:gap-3 p-3 md:p-4 rounded-xl hover:bg-slate-50 transition-colors text-center"
                          >
                            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                              <ind.icon className="w-5 h-5 md:w-6 md:h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                            </div>
                            <p className="text-xs md:text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                              {ind.label}
                            </p>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                    <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-slate-100 flex justify-center">
                      <Link
                        href="/industries"
                        onClick={onClose}
                        className="flex items-center gap-2 text-xs md:text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        View all industries <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                      </Link>
                    </div>
                  </div>
                )}

                {active === "resources" && (
                  <div className="max-w-md">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                      Resources
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {resources.map((r, i) => (
                        <motion.div
                          key={r.href}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05, duration: 0.2 }}
                        >
                          <Link
                            href={r.href}
                            onClick={onClose}
                            className="group flex items-center gap-3 p-4 rounded-xl hover:bg-blue-50/60 transition-colors"
                          >
                            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                              <r.icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                                {r.label}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">{r.desc}</p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Mobile Drawer ──────────────────────────────────────────────────────────

function MobileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Focus trap
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      drawerRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggle = (key: string) =>
    setExpanded((prev) => (prev === key ? null : key));

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm z-50 bg-white shadow-2xl flex flex-col"
            tabIndex={-1}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
              <Link href="/" className="flex items-center gap-2" onClick={onClose}>
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                  <span className="font-bold text-white font-[family-name:var(--font-syne)] text-sm">N</span>
                </div>
                <span className="font-semibold text-slate-900 font-[family-name:var(--font-syne)]">
                  Netwit
                </span>
              </Link>
              <button
                onClick={onClose}
                className="w-11 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Nav */}
            <nav className="flex-1 overflow-y-auto py-4">
              {/* Services accordion */}
              <div className="px-4 mb-1">
                <button
                  onClick={() => toggle("services")}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <span className="font-medium text-slate-900">Services</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform duration-200",
                      expanded === "services" && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {expanded === "services" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-2 pt-1">
                        {services.map((s) => (
                          <Link
                            key={s.href}
                            href={s.href}
                            onClick={onClose}
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-blue-50/60 transition-colors"
                          >
                            <s.icon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-900">{s.label}</p>
                              <p className="text-xs text-slate-500">{s.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Industries accordion */}
              <div className="px-4 mb-1">
                <button
                  onClick={() => toggle("industries")}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <span className="font-medium text-slate-900">Industries</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform duration-200",
                      expanded === "industries" && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {expanded === "industries" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-2 gap-1 pb-2 pt-1">
                        {industries.map((ind) => (
                          <Link
                            key={ind.href}
                            href={ind.href}
                            onClick={onClose}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-blue-50/60 transition-colors"
                          >
                            <ind.icon className="w-4 h-4 text-slate-600 flex-shrink-0" />
                            <span className="text-sm font-medium text-slate-900">{ind.label}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Resources accordion */}
              <div className="px-4 mb-1">
                <button
                  onClick={() => toggle("resources")}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <span className="font-medium text-slate-900">Resources</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform duration-200",
                      expanded === "resources" && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence>
                  {expanded === "resources" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-2 pt-1">
                        {resources.map((r) => (
                          <Link
                            key={r.href}
                            href={r.href}
                            onClick={onClose}
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-blue-50/60 transition-colors"
                          >
                            <r.icon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-slate-900">{r.label}</p>
                              <p className="text-xs text-slate-500">{r.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick links */}
              <div className="px-4 pt-4 border-t border-slate-100 mt-2">
                <div className="grid grid-cols-2 gap-1">
                  {quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center gap-2 px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-700">{link.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* CTA */}
            <div className="p-4 border-t border-slate-100">
              <Link href="/contact" onClick={onClose} className="block">
                <Button size="lg" className="w-full">
                  Book Free Audit
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center justify-center gap-4 mt-4">
                <a href="tel:+16047229996" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors">
                  <Phone className="w-4 h-4" />
                  Call us
                </a>
                <span className="text-slate-300">|</span>
                <a href="mailto:sales@netwit.ca" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors">
                  <Calendar className="w-4 h-4" />
                  Book a call
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<"services" | "industries" | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mega menu on escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMega(null);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const openMega = (menu: "services" | "industries") =>
    setActiveMega((prev) => (prev === menu ? null : menu));

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/60"
            : "bg-white"
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <span className="font-bold text-white font-[family-name:var(--font-syne)]">N</span>
                </div>
              </div>
              <span className="font-semibold text-xl text-slate-900 font-[family-name:var(--font-syne)] group-hover:text-blue-600 transition-colors">
                Netwit
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {/* Home */}
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-full hover:bg-blue-50/50 transition-all"
              >
                Home
              </Link>

              {/* Services trigger */}
              <button
                onClick={() => openMega("services")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1",
                  activeMega === "services"
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-600 hover:text-blue-600 hover:bg-blue-50/50"
                )}
              >
                Services
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    activeMega === "services" && "rotate-180"
                  )}
                />
              </button>

              {/* Industries trigger */}
              <button
                onClick={() => openMega("industries")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-1",
                  activeMega === "industries"
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-600 hover:text-blue-600 hover:bg-blue-50/50"
                )}
              >
                Industries
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    activeMega === "industries" && "rotate-180"
                  )}
                />
              </button>

              {/* Resources */}
              <div className="relative">
                <Link
                  href="/blog"
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-full hover:bg-blue-50/50 transition-all"
                >
                  Resources
                </Link>
              </div>

              {/* Quick links */}
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 rounded-full hover:bg-blue-50/50 transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link href="/contact">
                <Button size="sm">
                  Book Free Audit
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-3 rounded-xl hover:bg-slate-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-slate-700" />
            </button>
          </div>
        </nav>

        {/* Desktop Mega Menu */}
        <MegaMenu active={activeMega} onClose={() => setActiveMega(null)} />
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer open={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}

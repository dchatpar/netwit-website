import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Automation for Your Industry | Real Estate, Healthcare, Legal & More",
  description:
    "Netwit serves 10+ industries with AI automation: Real Estate, Healthcare, Legal & Immigration, Financial Services, eCommerce, Logistics, Hospitality, Education, SaaS, and Professional Services.",
  alternates: {
    canonical: "https://netwit.ca/industries",
  },
  openGraph: {
    title: "AI Automation for Your Industry | Netwit",
    description:
      "Industry-specific AI automation playbooks. We speak your language because we've solved your problems before.",
    url: "https://netwit.ca/industries",
  },
};

const industries = [
  {
    name: "Real Estate",
    slug: "real-estate",
    description: "Lead generation, property inquiries, appointment booking, and CRM management for brokerages and agents.",
    workflows: 8,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    icon: "🏠",
    priority: true,
  },
  {
    name: "Healthcare",
    slug: "healthcare",
    description: "Patient intake, appointment reminders, billing notifications, and care gap outreach automation.",
    workflows: 6,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
    icon: "🏥",
    priority: true,
  },
  {
    name: "Legal & Immigration",
    slug: "legal-immigration",
    description: "Client intake, document checklists, case status updates, and deadline management for law firms.",
    workflows: 7,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    icon: "⚖️",
    priority: true,
  },
  {
    name: "Financial Services",
    slug: "financial-services",
    description: "Client onboarding, compliance verification, portfolio updates, and appointment scheduling.",
    workflows: 5,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    icon: "💼",
  },
  {
    name: "eCommerce",
    slug: "ecommerce",
    description: "Abandoned cart recovery, post-purchase follow-up, inventory alerts, and customer support.",
    workflows: 6,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    icon: "🛒",
  },
  {
    name: "Logistics",
    slug: "logistics",
    description: "Shipment tracking, driver communication, client notifications, and delivery confirmations.",
    workflows: 4,
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80",
    icon: "🚚",
  },
  {
    name: "Hospitality",
    slug: "hospitality",
    description: "Booking management, guest communication, review requests, and upsell campaigns.",
    workflows: 5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    icon: "🏨",
  },
  {
    name: "Education",
    slug: "education",
    description: "Enrollment follow-up, course reminders, student support, and alumni engagement.",
    workflows: 4,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    icon: "🎓",
  },
  {
    name: "SaaS",
    slug: "saas",
    description: "Onboarding automation, feature adoption campaigns, churn prevention, and upgrade triggers.",
    workflows: 7,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    icon: "💻",
  },
  {
    name: "Professional Services",
    slug: "professional-services",
    description: "Client intake, project kickoff automation, milestone tracking, and renewal management.",
    workflows: 5,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    icon: "👔",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Industries</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Agents Built for Your World.
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Industry-specific automation playbooks developed from real-world expertise.
                We speak your language because we&apos;ve solved your problems before.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Priority Industries */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-8">
                Priority Industries
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-6">
              {industries
                .filter((i) => i.priority)
                .map((industry, index) => (
                  <AnimatedSection key={industry.name} delay={index * 100}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="group block h-full overflow-hidden rounded-3xl"
                    >
                      <div className="relative h-80">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                          style={{ backgroundImage: `url(${industry.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent" />
                        <div className="absolute inset-0 bg-[#0057FF]/0 group-hover:bg-blue-100 transition-colors duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <Badge variant="blue" className="mb-3">PRIORITY</Badge>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{industry.icon}</span>
                            <h3 className="text-2xl font-bold font-[var(--font-syne)] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                              {industry.name}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-600 mb-4">
                            {industry.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-cyan-600 font-[var(--font-jetbrains)]">
                              {industry.workflows} workflows automated
                            </span>
                            <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-600 transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
            </div>
          </div>
        </section>

        {/* All Industries */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-8">
                All Industries
              </h2>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, index) => (
                <AnimatedSection key={industry.name} delay={index * 50}>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group flex items-center gap-4 p-6 bg-white border border-slate-200 rounded-2xl hover:shadow-md hover:border-blue-200 transition-all duration-300"
                  >
                    <div
                      className="w-16 h-16 rounded-xl bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url(${industry.image})` }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{industry.icon}</span>
                        <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 truncate">
                          {industry.name}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {industry.description}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section className="relative py-16 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <AnimatedSection delay={0}>
                <p className="text-4xl font-bold text-blue-600 font-[var(--font-syne)]">10+</p>
                <p className="text-sm text-slate-600">Industries Served</p>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <p className="text-4xl font-bold text-cyan-600 font-[var(--font-syne)]">50+</p>
                <p className="text-sm text-slate-600">Workflow Templates</p>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="text-4xl font-bold text-teal-600 font-[var(--font-syne)]">340%</p>
                <p className="text-sm text-slate-600">Avg Lead Increase</p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <p className="text-4xl font-bold text-purple-600 font-[var(--font-syne)]">91%</p>
                <p className="text-sm text-slate-600">Avg No-Show Reduction</p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Don&apos;t See Your Industry?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our automation framework is industry-agnostic. If you have processes, we can automate them.
                Contact us to discuss your specific needs.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Discuss Your Needs
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

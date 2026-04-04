import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  BrainCircuit,
  Target,
  Zap,
  Database,
  MessageSquare,
  Settings,
  Network,
  Users,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AI Automation Services | Agentic Workflow, Sales & Marketing",
  description:
    "Explore Netwit's 8 AI automation domains: Agentic Workflow Design, AI Sales Development, Marketing Automation, Lead Generation, Conversational AI, CRM Automation, and more.",
  alternates: {
    canonical: "https://netwit.ca/services",
  },
  openGraph: {
    title: "AI Automation Services | Netwit",
    description:
      "8 AI automation domains designed to run your business autonomously. From lead generation to customer service.",
    url: "https://netwit.ca/services",
  },
};

const services = [
  {
    icon: <BrainCircuit className="w-10 h-10 text-blue-600" />,
    title: "Agentic Workflow Design",
    description:
      "Design end-to-end multi-agent systems where agents think, decide, and execute autonomously. Our flagship service for enterprises ready to transform their operations.",
    deliverables: ["Multi-agent architecture", "Workflow orchestration", "Error handling", "Escalation logic"],
    href: "/services/agentic-workflow-design",
    tag: "FLAGSHIP",
    color: "blue",
  },
  {
    icon: <Target className="w-10 h-10 text-cyan-600" />,
    title: "AI Sales Development",
    description:
      "AI SDR agents that prospect, qualify, sequence, and follow up 24/7. Deliver ready-to-close leads to your team without the overhead of human SDRs.",
    deliverables: ["Lead prospecting", "ICP scoring", "Multi-channel outreach", "CRM sync"],
    href: "/services/ai-sales-development",
    tag: "HIGH DEMAND",
    color: "cyan",
  },
  {
    icon: <Zap className="w-10 h-10 text-teal-600" />,
    title: "Marketing Automation",
    description:
      "Orchestrate campaigns across email, WhatsApp, and SMS with adaptive personalization. Agents optimize timing, content, and channel based on behavior.",
    deliverables: ["Email campaigns", "WhatsApp automation", "SMS sequences", "A/B testing"],
    href: "/services/marketing-automation",
    tag: "POPULAR",
    color: "teal",
  },
  {
    icon: <Database className="w-10 h-10 text-purple-600" />,
    title: "Lead Generation AI",
    description:
      "Deliver qualified, enriched leads straight to your inbox. Agents tap data sources, score against ICP, and route prospects to the right person at the right time.",
    deliverables: ["Data sourcing", "Enrichment", "ICP scoring", "Lead routing"],
    href: "/services/lead-generation",
    tag: "ROI+",
    color: "purple",
  },
  {
    icon: <MessageSquare className="w-10 h-10 text-blue-600" />,
    title: "Conversational AI",
    description:
      "Build intelligent chatbots that qualify leads, book appointments, and answer complex questions across website, WhatsApp, and messaging platforms.",
    deliverables: ["Multi-channel deployment", "CRM integration", "Intelligent escalation", "24/7 availability"],
    href: "/services/conversational-ai",
    tag: "NEW",
    color: "blue",
  },
  {
    icon: <Settings className="w-10 h-10 text-cyan-600" />,
    title: "CRM Automation",
    description:
      "Keep your CRM perfect automatically. Agents update records, score contacts, trigger workflows, and ensure no follow-up ever falls through the cracks.",
    deliverables: ["Auto contact updates", "Deal staging", "Task creation", "Duplicate detection"],
    href: "/services/crm-automation",
    tag: "EFFICIENCY",
    color: "cyan",
  },
  {
    icon: <Network className="w-10 h-10 text-teal-600" />,
    title: "AI Infrastructure",
    description:
      "Connect and orchestrate your entire tech stack. Agents handle the plumbing — APIs, webhooks, cloud platforms — so your systems work as one.",
    deliverables: ["API integration", "Webhook management", "Cloud orchestration", "Real-time sync"],
    href: "/services/ai-infrastructure",
    tag: "TECHNICAL",
    color: "teal",
  },
  {
    icon: <Users className="w-10 h-10 text-purple-600" />,
    title: "Managed AI Ops",
    description:
      "We don't just build and disappear. Ongoing monitoring, optimization, incident response, and monthly reports. Your agents, managed by experts.",
    deliverables: ["24/7 monitoring", "Performance dashboard", "Monthly optimization", "Dedicated manager"],
    href: "/services/managed-ai-ops",
    tag: "SUPPORT",
    color: "purple",
  },
];

const comparisons = [
  { feature: "Multi-agent orchestration", netwit: true, traditional: false, inhouse: "Partial" },
  { feature: "24/7 autonomous operation", netwit: true, traditional: false, inhouse: false },
  { feature: "Managed operations included", netwit: true, traditional: false, inhouse: false },
  { feature: "Industry-specific playbooks", netwit: true, traditional: false, inhouse: "Limited" },
  { feature: "Weeks to production", netwit: true, traditional: true, inhouse: false },
  { feature: "No hiring required", netwit: true, traditional: false, inhouse: false },
];

const integrations = [
  { name: "CRM Systems", icon: "💼" },
  { name: "Email Platforms", icon: "📧" },
  { name: "Messaging Apps", icon: "💬" },
  { name: "Calendar Systems", icon: "📅" },
  { name: "Cloud Providers", icon: "☁️" },
  { name: "Analytics Platforms", icon: "📊" },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Our Services</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Eight Automation Domains.
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  One AI Workforce.
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                From lead generation to customer service, we deploy specialized AI agents that
                work together as a unified system — designed, built, and managed by our team.
              </p>
              <Link href="/contact">
                <Button size="lg" variant="gradient" icon={<ArrowRight className="w-5 h-5" />}>
                  Not Sure Which Service Fits?
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* Services Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="grid md:grid-cols-2 gap-6">
                {services.map((service, index) => (
                  <AnimatedSection key={service.title} delay={index * 50}>
                    <Link
                      href={service.href}
                      className="group block h-full p-8 bg-white border border-slate-200 rounded-3xl hover:shadow-lg hover:border-blue-200 transition-all duration-300"
                    >
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">{service.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900">
                              {service.title}
                            </h3>
                            <Badge variant={service.color as "cyan" | "teal" | "purple" | "blue"}>
                              {service.tag}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 mb-4">
                            {service.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.deliverables.map((item) => (
                              <span
                                key={item}
                                className="text-xs px-2 py-1 bg-slate-100 rounded-lg text-cyan-600 font-[var(--font-jetbrains)]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors flex-shrink-0" />
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Why Netwit vs Competitors */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Why Netwit</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Netwit vs. The Alternatives
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  See how our agentic approach compares to traditional automation tools and in-house teams.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-4 px-4 text-sm font-medium text-slate-600">Feature</th>
                      <th className="text-center py-4 px-4 text-sm font-medium text-blue-600">Netwit</th>
                      <th className="text-center py-4 px-4 text-sm font-medium text-slate-600">Traditional Tools</th>
                      <th className="text-center py-4 px-4 text-sm font-medium text-slate-600">In-House Team</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((row) => (
                      <tr
                        key={row.feature}
                        className="border-b border-slate-100 hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-4 px-4 text-sm text-slate-900">{row.feature}</td>
                        <td className="text-center py-4 px-4">
                          {typeof row.netwit === "boolean" && row.netwit ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-600 mx-auto" />
                          ) : (
                            <span className="text-sm text-blue-600">{row.netwit}</span>
                          )}
                        </td>
                        <td className="text-center py-4 px-4">
                          {typeof row.traditional === "boolean" && row.traditional ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-600 mx-auto" />
                          ) : row.traditional === false ? (
                            <span className="w-5 h-5 rounded-full border border-slate-300 mx-auto block" />
                          ) : (
                            <span className="text-sm text-slate-600">{row.traditional}</span>
                          )}
                        </td>
                        <td className="text-center py-4 px-4">
                          {typeof row.inhouse === "boolean" && row.inhouse ? (
                            <CheckCircle2 className="w-5 h-5 text-teal-600 mx-auto" />
                          ) : row.inhouse === false ? (
                            <span className="w-5 h-5 rounded-full border border-slate-300 mx-auto block" />
                          ) : (
                            <span className="text-sm text-slate-600">{row.inhouse}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Integrations</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Connects With Your Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  We integrate with the tools you already use. No rip-and-replace required.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {integrations.map((item, index) => (
                  <div
                    key={item.name}
                    className="p-6 bg-white border border-slate-200 rounded-2xl text-center hover:shadow-md hover:border-blue-200 transition-colors"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <p className="text-sm text-slate-600">{item.name}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Not Sure Which Service Fits Your Business?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Let&apos;s audit your operations together. We&apos;ll identify the highest-impact
                automation opportunities and create a custom roadmap for your business.
              </p>
              <Link href="/contact">
                <Button size="lg" variant="gradient" icon={<ArrowRight className="w-5 h-5" />}>
                  Book Your Free AI Audit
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

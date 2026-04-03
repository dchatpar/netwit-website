import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Target, Filter, Zap, TrendingUp, Database } from "lucide-react";

const capabilities = [
  {
    icon: <Target className="w-8 h-8 text-blue-600" />,
    title: "ICP Targeting",
    description: "Define your ideal customer profile and let AI find companies and contacts that match exactly.",
  },
  {
    icon: <Filter className="w-8 h-8 text-cyan-600" />,
    title: "Multi-Source Enrichment",
    description: "Append verified emails, phone numbers, job titles, and company data from 50+ data providers.",
  },
  {
    icon: <Zap className="w-8 h-8 text-teal-600" />,
    title: "Automated Scoring",
    description: "Score leads against your ICP in real time. Route high-intent leads to sales instantly.",
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-purple-600" />,
    title: "Intent Signals",
    description: "Surface leads actively researching competitors, hiring, or showing buying signals.",
  },
];

const workflows = [
  { name: "Data Sources", description: "Public databases, directories, social platforms, and API feeds", example: "LinkedIn Sales Navigator, ZoomInfo, Clearbit" },
  { name: "Prospect Discovery", description: "AI-powered identification of companies matching your ICP", example: "Firmographics + technographic matching" },
  { name: "Enrichment", description: "Append company and contact data — email, phone, title, LinkedIn", example: "FullContact, Apollo, Hunter.io" },
  { name: "ICP Scoring", description: "Score each lead against your ideal customer profile", example: "Company size, industry, tech stack, intent" },
  { name: "Routing", description: "Route to the right person at the right time via CRM or Slack", example: "HubSpot, Salesforce, Slack" },
  { name: "Delivery", description: "Qualified leads straight to your inbox or CRM — no manual work", example: "Daily digest or real-time webhook" },
];

const metrics = [
  { value: "340%", label: "Average increase in qualified leads within 90 days" },
  { value: "12 min", label: "Average time from lead capture to sales notification" },
  { value: "50+", label: "Data sources integrated for enrichment" },
  { value: "94%", label: "Email deliverability rate with verified addresses" },
];

const faqs = [
  {
    question: "How is Netwit's lead generation different from buying a list?",
    answer: "Purchased lists are stale, inaccurate, and cause spam complaints. Netwit's leads are generated in real time from live data sources, verified at the moment of capture. Every lead is enriched, scored, and routed automatically — no manual list management.",
  },
  {
    question: "What CRM platforms do you integrate with?",
    answer: "We integrate with HubSpot, Salesforce, Pipedrive, Zoho, and any CRM that supports webhooks or has an API. Leads can also be delivered to Slack, email, or a custom dashboard.",
  },
  {
    question: "How do you ensure email deliverability?",
    answer: "Every email address is verified in real time through multi-step validation (syntax, domain MX records, SMTP verification). We maintain a 94%+ deliverability rate by never sending to unverified addresses.",
  },
  {
    question: "What's the minimum contract length?",
    answer: "We offer month-to-month plans alongside annual contracts. Most clients see measurable lead quality improvements within the first 30 days.",
  },
];

export default function LeadGenerationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <Badge variant="purple" className="mb-4">ROI+</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Qualified Leads.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Straight to Your Inbox.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    We don&apos;t just generate leads — we deliver qualified, enriched leads routed to the
                    right person at the right time. No manual prospecting, no purchased lists, no spam.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Lead Gen Audit
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg">
                        See Case Studies
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Target className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Live Lead Funnel</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { stage: "Discovery", count: "2,847", status: "complete", color: "bg-teal-600" },
                        { stage: "Enrichment", count: "1,203", status: "complete", color: "bg-teal-600" },
                        { stage: "ICP Scoring", count: "892", status: "complete", color: "bg-teal-600" },
                        { stage: "Routing", count: "347", status: "active", color: "bg-[#0057FF] animate-pulse" },
                        { stage: "Delivered", count: "312", status: "pending", color: "bg-white/20" },
                      ].map((step) => (
                        <div
                          key={step.stage}
                          className={`flex items-center justify-between p-3 rounded-xl ${
                            step.status === "complete"
                              ? "bg-[rgba(0,255,209,0.1)]"
                              : step.status === "active"
                              ? "bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)]"
                              : "bg-slate-100"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${step.color}`} />
                            <span className="text-sm font-medium text-slate-900">{step.stage}</span>
                          </div>
                          <span className="text-sm font-mono text-slate-600">{step.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Capabilities */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">What We Deliver</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Beyond Basic Lead Generation
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Real-time, verified, scored — leads that sales teams actually want to follow up on.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((cap, index) => (
                <AnimatedSection key={cap.title} delay={index * 100}>
                  <div className="p-6 h-full bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl">
                    <div className="mb-4">{cap.icon}</div>
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {cap.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* What We Build */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">The Funnel</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  How Leads Flow to Your CRM
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {workflows.map((workflow, index) => (
                <AnimatedSection key={workflow.name} delay={index * 50}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <Database className="w-5 h-5 text-cyan-600" />
                      <h3 className="font-semibold font-[var(--font-syne)] text-slate-900">
                        {workflow.name}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{workflow.description}</p>
                    <p className="text-xs text-teal-600 font-[var(--font-jetbrains)]">
                      Example: {workflow.example}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Results</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Numbers That Speak for Themselves
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric, index) => (
                <AnimatedSection key={metric.label} delay={index * 100}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center">
                    <div className="text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                      {metric.value}
                    </div>
                    <p className="text-sm text-slate-600">{metric.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">FAQ</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Common Questions
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl px-6"
                  >
                    <AccordionTrigger className="text-left text-slate-900 hover:text-cyan-600 transition-colors py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Your Sales Team Deserves Better Leads.
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a 30-minute lead generation audit. We&apos;ll show you exactly where your pipeline
                is leaking and how AI-powered lead generation can fill it.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Lead Gen Audit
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

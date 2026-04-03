import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Building2, Phone, Calendar, MessageSquare, ClipboardList, TrendingUp, CheckCircle2, Home } from "lucide-react";

const workflows = [
  { name: "Lead Qualification", description: "AI scores and qualifies inbound inquiries against your ICP, routing hot leads to agents immediately", icon: TrendingUp },
  { name: "Property Inquiry Response", description: "Instant AI-powered responses to listing inquiries across email, website, and messaging platforms", icon: MessageSquare },
  { name: "Appointment Scheduling", description: "AI coordinates showing appointments, sends confirmations, and updates calendars automatically", icon: Calendar },
  { name: "CRM Synchronization", description: "Every interaction logged to your CRM with enrichment data — contacts, properties, and notes", icon: ClipboardList },
  { name: "Open House Automation", description: "Lead capture, follow-up sequencing, and interest assessments from open house visitors", icon: Home },
  { name: "Listing Status Updates", description: "Automated notifications to interested buyers when properties go on market, change price, or go pending", icon: Building2 },
];

const results = [
  { metric: "340%", label: "Increase in qualified leads" },
  { metric: "5min", label: "Average response time to inquiries" },
  { metric: "2.4×", label: "More showings booked per listing" },
  { metric: "67%", label: "Reduction in lead follow-up time" },
];

const faqs = [
  {
    question: "Which real estate CRMs do you integrate with?",
    answer: "We integrate with all major real estate CRMs including Follow Up Boss, LionDesk, RealGeeks, Boomtown, and Kunversion. We also support generic CRM webhooks and API integrations for custom setups.",
  },
  {
    question: "How does the AI handle multiple properties and agents?",
    answer: "Our system is multi-agent by design. Different properties can have different qualification criteria, and leads are automatically routed to the appropriate agent based on geography, property type, and agent assignment rules you define.",
  },
  {
    question: "Can the AI handle high-volume periods like open houses?",
    answer: "Absolutely. During peak periods, the AI scales to handle hundreds of simultaneous inquiries without degradation. We&apos;ve processed 500+ inquiries from a single open house weekend with zero response delays.",
  },
  {
    question: "What about data privacy for client information?",
    answer: "All lead data is encrypted and handled in compliance with TCPA and state-level telemarketing regulations. We do not sell or share lead data. Our workflows are configurable to match your brokerage&apos;s compliance requirements.",
  },
];

export default function RealEstatePage() {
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
                  <Badge variant="cyan" className="mb-4">PRIORITY INDUSTRY</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Every Inquiry.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Answered in Minutes.
                    </span>
                    <br />
                    Not Hours.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that respond to property inquiries instantly, qualify leads 24/7, and sync everything to your CRM
                    — so your agents spend time closing deals, not answering messages. Brokerages using our automation
                    see a 340% increase in qualified leads and response times under 5 minutes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Brokerage Assessment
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
                      <Home className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Lead Intelligence</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">New Inquiries Today</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">+18</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[78%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">4min</p>
                          <p className="text-xs text-slate-600">Avg Response Time</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">92%</p>
                          <p className="text-xs text-slate-600">Qualification Rate</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Hot Lead — Immediate Routing</p>
                        <p className="text-lg font-semibold text-slate-900">Marina District 2BR — Agent James</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Workflows */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Workflows</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  The Complete Real Estate Automation Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first inquiry to signed contract, our AI agents handle every touchpoint in the
                  client journey — keeping leads warm and your agents focused on closings.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflows.map((workflow, index) => (
                <AnimatedSection key={workflow.name} delay={index * 75}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center mb-4">
                      <workflow.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-2">{workflow.name}</h3>
                    <p className="text-sm text-slate-600">{workflow.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Results</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Real Numbers from Real Brokerages
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-4 gap-6">
              {results.map((result, index) => (
                <AnimatedSection key={result.label} delay={index * 100}>
                  <div className="text-center p-8 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl">
                    <p className="text-5xl font-bold text-blue-600 font-[var(--font-syne)] mb-2">
                      {result.metric}
                    </p>
                    <p className="text-slate-600">{result.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-24 bg-slate-50">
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
        <section className="relative py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                How Many Leads Are You Losing to Slow Follow-Up?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free brokerage automation assessment and see exactly how many leads
                your team is losing to competitors who respond faster.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Brokerage Assessment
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

import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Truck, MessageSquare, MapPin, Bell, Phone, CheckCircle2 } from "lucide-react";

const workflows = [
  { name: "Shipment Tracking", description: "Proactive AI-powered tracking updates sent to customers at every key milestone", icon: MapPin },
  { name: "Driver Communication", description: "Automated routing of driver updates, delay notifications, and dispatch instructions", icon: Truck },
  { name: "Client Notifications", description: "Delivery window confirmations, ETA updates, and proof-of-delivery alerts", icon: Bell },
  { name: "Exception Handling", description: "AI-powered first-response for delivery exceptions — weather delays, address issues, failed attempts", icon: Phone },
  { name: "Customer Support", description: "AI responses to tracking inquiries, rescheduling requests, and delivery complaints 24/7", icon: MessageSquare },
  { name: "Delivery Confirmation", description: "Automated proof-of-delivery collection and customer satisfaction follow-up", icon: CheckCircle2 },
];

const results = [
  { metric: "89%", label: "Reduction in tracking calls" },
  { metric: "45%", label: "Faster exception resolution" },
  { metric: "4.1×", label: "More on-time deliveries" },
  { metric: "67%", label: "Improvement in NPS" },
];

const faqs = [
  {
    question: "Which logistics platforms do you integrate with?",
    answer: "We integrate with major TMS platforms including ShipBob, Flexport, project44, FourKites, and generic EDI/API connections. We also support direct carrier API integrations for FedEx, UPS, USPS, and regional carriers.",
  },
  {
    question: "How does the AI handle delivery exceptions?",
    answer: "When an exception occurs, the AI immediately categorizes it (weather delay, wrong address, failed delivery attempt), pulls relevant context, and initiates the appropriate workflow — rescheduling, driver re-routing, or customer re-notification — without human intervention for standard cases.",
  },
  {
    question: "Can the AI handle high-volume periods like holiday peaks?",
    answer: "Yes. Our infrastructure scales automatically for volume spikes. We&apos;ve handled peak seasons with 8× normal shipment volumes. AI agents maintain response quality even during extreme peaks because they don&apos;t get overwhelmed.",
  },
  {
    question: "How do you handle multi-leg shipments and cross-docking?",
    answer: "Our shipment tracking follows the full journey — from pickup through each transfer point to final delivery. Customers receive updates at each handoff, and your team gets alerts when a leg is delayed so you can proactively manage downstream impacts.",
  },
];

export default function LogisticsPage() {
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
                  <Badge variant="cyan" className="mb-4">INDUSTRY</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Every Shipment.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Every Update.
                    </span>
                    <br />
                    Automated.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle shipment tracking, driver communication, customer notifications, and exception handling —
                    so your operations team focuses on moving freight, not answering tracking calls. Logistics companies
                    using our automation see 89% fewer tracking-related calls and 45% faster exception resolution.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Operations Assessment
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
                      <Truck className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Operations Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Shipments</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">247</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[91%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">5</p>
                          <p className="text-xs text-slate-600">Exceptions Today</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">94%</p>
                          <p className="text-xs text-slate-600">On-Time Rate</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Exception Alert</p>
                        <p className="text-lg font-semibold text-slate-900">Route 47 — Weather delay, auto-rescheduling</p>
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
                  Automation for the Entire Delivery Lifecycle
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first pickup to final delivery, our AI agents handle the communication
                  and coordination that keeps your operations running smoothly.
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
                  Operational Improvements Within 60 Days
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
                How Many Tracking Calls Is Your Team Handling?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free logistics automation assessment and see exactly where AI can reduce
                customer calls and speed up exception handling.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Operations Assessment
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

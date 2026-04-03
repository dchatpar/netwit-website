import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Building2, Calendar, Star, MessageSquare, Bell, Wine, CheckCircle2 } from "lucide-react";

const workflows = [
  { name: "Booking Management", description: "AI-powered reservation handling, modification requests, and cancellation processing 24/7", icon: Calendar },
  { name: "Guest Communication", description: "Pre-arrival information, check-in guidance, and concierge-style inquiries handled by AI", icon: MessageSquare },
  { name: "Review Requests", description: "Post-stay review requests timed for maximum response — managing your online reputation", icon: Star },
  { name: "Upsell Campaigns", description: "AI-driven upsell offers for room upgrades, dining, spa services, and early check-in", icon: Wine },
  { name: "Amenity Alerts", description: "Notifications for pool hours, gym availability, restaurant specials, and events", icon: Bell },
  { name: "Loyalty Engagement", description: "Automated loyalty program communications, point balance updates, and reward reminders", icon: CheckCircle2 },
];

const results = [
  { metric: "38%", label: "Increase in direct bookings" },
  { metric: "2.4×", label: "More upsell conversions" },
  { metric: "52%", label: "Improvement in review scores" },
  { metric: "67%", label: "Reduction in front desk calls" },
];

const faqs = [
  {
    question: "Which property management systems do you integrate with?",
    answer: "We integrate with major PMS platforms including Opera, Cloudbeds, Mews, RoomRaccoon, and generic PMS webhooks. Our integration handles reservations, guest profiles, room status, and billing data in real-time.",
  },
  {
    question: "How does the AI handle guest complaints?",
    answer: "The AI identifies complaint patterns (noise, cleanliness, service delays) and initiates appropriate responses — room service re-delivery, amenity credits, or escalation to management. All complaint handling is logged for management review and service recovery tracking.",
  },
  {
    question: "Can the AI communicate in multiple languages?",
    answer: "Yes. The AI communicates in the guest&apos;s preferred language based on booking data or detected language. We support 40+ languages with natural, contextually appropriate responses for hospitality settings.",
  },
  {
    question: "How do you handle sensitive guest information?",
    answer: "Guest data is encrypted and handled in compliance with PCI DSS for payment data. We do not store sensitive financial information beyond what's needed for the automation. Our systems are designed to minimize data retention while maximizing guest experience.",
  },
];

export default function HospitalityPage() {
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
                    Every Guest.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Every Stay.
                    </span>
                    <br />
                    A Five-Star Experience.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle booking management, guest communication, upselling, and reputation management —
                    so your front desk focuses on in-person hospitality while AI handles every digital touchpoint.
                    Properties using our automation see 38% more direct bookings and 52% improvement in review scores.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Property Assessment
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
                      <Building2 className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Guest Experience</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Occupancy Tonight</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">87%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[87%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">23</p>
                          <p className="text-xs text-slate-600">Upsell Offers Sent</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">4.8</p>
                          <p className="text-xs text-slate-600">Avg Guest Rating</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Active Guest</p>
                        <p className="text-lg font-semibold text-slate-900">Room 312 — Early check-in request</p>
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
                  The Complete Hospitality Automation Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From booking to checkout, our AI agents handle every digital guest interaction
                  so your staff can focus on creating memorable in-person experiences.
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
                  Guest Experience Improvements Within 60 Days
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
                How Many Front Desk Calls Could Your Team Avoid?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free hospitality automation assessment and see exactly where AI can
                reduce operational burden and improve guest satisfaction scores.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Property Assessment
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

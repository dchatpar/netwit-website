import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Mail, ShieldCheck, BarChart3, Zap, RefreshCcw, Inbox } from "lucide-react";

const capabilities = [
  { title: "AI Copywriting", description: "Personalized email copy generated at scale — each message tailored to recipient behavior and preferences", icon: Mail },
  { title: "Smart Send-Time", description: "AI determines the optimal delivery time for each recipient based on their historical engagement patterns", icon: Zap },
  { title: "Deliverability Monitoring", description: "Real-time tracking of inbox placement, spam scores, and deliverability issues with automated remediation", icon: ShieldCheck },
  { title: "A/B Testing at Scale", description: "Automated multi-variant testing of subject lines, content, and send times with winner selection", icon: BarChart3 },
  { title: "List Hygiene", description: "AI-powered bounce handling, spam trap detection, and engagement-based list segmentation", icon: RefreshCcw },
  { title: "Analytics & Attribution", description: "Full-funnel attribution from send to conversion, with AI-generated insights and recommendations", icon: Inbox },
];

const results = [
  { metric: "4.2×", label: "Average lift in open rates" },
  { metric: "99%", label: "Deliverability rate maintained" },
  { metric: "67%", label: "Reduction in spam complaints" },
  { metric: "3.1×", label: "Increase in click-through rates" },
];

const faqs = [
  {
    question: "What email service providers do you integrate with?",
    answer: "We integrate with all major ESPs including SendGrid, Mailgun, Postmark, Amazon SES, Klaviyo, and HubSpot. Our infrastructure layer sits on top of your existing ESP — you keep your sending infrastructure while gaining our AI optimization layer.",
  },
  {
    question: "How does AI-generated email copy actually work?",
    answer: "You provide your brand guidelines, product information, and example successful campaigns. Our AI generates copy variations that are tested against your audience. The system learns which messages resonate with which segments and continuously refines its approach.",
  },
  {
    question: "How do you maintain deliverability?",
    answer: "We monitor every signal that affects deliverability — bounce rates, complaint rates, engagement metrics, and spam trap hits. When issues arise, we automatically adjust sending patterns, pause problematic segments, and implement remediation procedures. Our clients maintain 99%+ deliverability rates.",
  },
  {
    question: "What about compliance with CAN-SPAM and GDPR?",
    answer: "All emails generated through our infrastructure include proper unsubscribe mechanisms, physical address headers, and consent tracking. We maintain suppression lists, handle deletion requests, and provide audit logs for compliance evidence. GDPR and CCPA compliance is built into every workflow.",
  },
];

export default function EmailInfrastructurePage() {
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
                  <Badge variant="cyan" className="mb-4">CHANNEL</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Email That Gets
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Opened. Clicked. Converted.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI-powered email infrastructure — from copy generation to send-time optimization to deliverability management.
                    Every email personalized, every send optimized, every metric tracked. Clients see 4.2× lift in open rates
                    and 99% deliverability maintained across billions of messages.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        See Email Demo
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg">
                        See Results
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Mail className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Email Performance</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Last Campaign — Open Rate</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">42%</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[42%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">8.3%</p>
                          <p className="text-xs text-slate-600">Click Rate</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">99.1%</p>
                          <p className="text-xs text-slate-600">Delivered</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">AI Optimization</p>
                        <p className="text-lg font-semibold text-slate-900">Send time adjusted per-recipient · +18% opens</p>
                      </div>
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
                <SectionLabel className="justify-center mb-4">Capabilities</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  The Complete AI Email Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first draft to final delivery, every step of your email program optimized
                  by AI — personalized at scale, delivered reliably, measured precisely.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {capabilities.map((cap, index) => (
                <AnimatedSection key={cap.title} delay={index * 75}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center mb-4">
                      <cap.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-2">{cap.title}</h3>
                    <p className="text-sm text-slate-600">{cap.description}</p>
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
                  Email Performance at Scale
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
                What&apos;s Your Current Email Open Rate?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book an email infrastructure assessment and see exactly where AI can
                improve your open rates, click rates, and deliverability.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  See Email Demo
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

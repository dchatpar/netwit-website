import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Briefcase, Shield, Clock, Users, FileText, Bell, CheckCircle2 } from "lucide-react";

const workflows = [
  { name: "Client Onboarding", description: "Automated KYC collection, document requests, and account setup for new clients", icon: Users },
  { name: "Compliance Verification", description: "Automated background checks, sanction screening, and regulatory document validation", icon: Shield },
  { name: "Portfolio Updates", description: "AI-powered personalized portfolio performance reports delivered on schedule", icon: Briefcase },
  { name: "Appointment Scheduling", description: "Automated booking for financial consultations with appropriate advisors", icon: Clock },
  { name: "Document Reminders", description: "Proactive reminders for document renewals, disclosures, and regulatory filings", icon: FileText },
  { name: "Client Re-engagement", description: "Automated outreach to dormant clients with personalized re-activation campaigns", icon: Bell },
];

const results = [
  { metric: "70%", label: "Reduction in onboarding time" },
  { metric: "2.8×", label: "More clients onboarded monthly" },
  { metric: "99%", label: "Compliance document accuracy" },
  { metric: "45hrs", label: "Advisor hours freed per week" },
];

const faqs = [
  {
    question: "How do you handle sensitive financial data?",
    answer: "We implement bank-grade encryption for all data in transit and at rest. Our systems are SOC 2 Type II compliant and we maintain strict data isolation between clients. All operations staff undergo background checks and data handling training.",
  },
  {
    question: "What compliance frameworks do you support?",
    answer: "We support workflows aligned with SEC, FINRA, CFPB, and state-level regulatory requirements. Our compliance engine understands KYC/AML requirements, suitability rules, and disclosure obligations for retail and institutional clients.",
  },
  {
    question: "How does the AI handle suitability assessments?",
    answer: "The AI collects risk tolerance, investment horizon, and financial objectives during onboarding, then flags recommendations that may not meet suitability standards for advisor review before delivery to the client.",
  },
  {
    question: "Can the system integrate with our existing wealth management platform?",
    answer: "We integrate with major platforms including Orion, Tamarac, Black Diamond, Salesforce Financial Services, and generic API/webhook connections. Integration requirements are mapped during the discovery phase.",
  },
];

export default function FinancialServicesPage() {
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
                    Compliance.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Onboarding.
                    </span>
                    <br />
                    Follow-Up. Faster.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that automate client onboarding, compliance verification, portfolio communications, and appointment scheduling —
                    so your advisors spend more time advising and less time on paperwork. Financial practices using our automation
                    onboard 2.8× more clients with 70% less administrative time.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Practice Assessment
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
                      <Briefcase className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Practice Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Clients Onboarded</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">+12</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[85%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">3days</p>
                          <p className="text-xs text-slate-600">Avg Onboarding</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">0</p>
                          <p className="text-xs text-slate-600">Compliance Flags</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Next Review</p>
                        <p className="text-lg font-semibold text-slate-900">Chen portfolio — Q4 update due</p>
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
                  Built for Financial Services Operations
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From initial inquiry to ongoing portfolio management, our AI agents handle the
                  administrative and compliance tasks that slow down your practice.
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
                  Operational Improvements Within 90 Days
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
                How Much Time Are Your Advisors Spending on Paperwork?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free financial services automation assessment and see exactly where AI can
                reclaim time for your advisors and improve client experience.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Practice Assessment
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

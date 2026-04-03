import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Scale, ClipboardList, Bell, FileText, Clock, CheckCircle2, Calendar, Users } from "lucide-react";

const workflows = [
  { name: "Client Intake", description: "Automated collection of case details, document requests, and preliminary eligibility assessment", icon: ClipboardList },
  { name: "Document Checklists", description: "AI-generated personalized document checklists for each case type, sent to clients automatically", icon: FileText },
  { name: "Case Status Updates", description: "Proactive AI-powered status notifications to clients as cases progress through stages", icon: Bell },
  { name: "Deadline Management", description: "Critical filing deadline tracking with automated reminders to staff and clients weeks in advance", icon: Calendar },
  { name: "Consultation Scheduling", description: "AI-powered booking for consultations with appropriate attorneys based on case type and availability", icon: Clock },
  { name: "Client Reminders", description: "Automated reminders for upcoming appointments, document deadlines, and scheduled interviews", icon: CheckCircle2 },
];

const results = [
  { metric: "85%", label: "Reduction in missed deadlines" },
  { metric: "3.1×", label: "More consultations booked" },
  { metric: "60hrs", label: "Staff hours saved per month" },
  { metric: "94%", label: "Client satisfaction score" },
];

const faqs = [
  {
    question: "How does the AI handle sensitive legal information?",
    answer: "Data security is paramount. All case information is encrypted in transit and at rest. Our workflows are designed to minimize data retention — we only store what's needed for the automation. We sign Business Associate Agreements (BAAs) and comply with all applicable bar association data handling requirements.",
  },
  {
    question: "Can the AI distinguish between different case types?",
    answer: "Yes. During intake, the AI collects case type and jurisdiction, then routes to the appropriate workflow with case-specific document checklists, deadline calculators, and escalation paths. Immigration, family law, business law, and criminal defense all have distinct workflows.",
  },
  {
    question: "What if a client responds with a complex legal question?",
    answer: "The AI is designed to handle administrative and informational queries. Complex legal questions are immediately escalated to the appropriate attorney with full context. The system never provides legal advice — it facilitates communication and administrative tasks.",
  },
  {
    question: "How do you handle deadline calculations for different case types?",
    answer: "Our deadline engine is jurisdiction and case-type aware. It knows filing windows, response deadlines, and notice periods for each supported case type. Critical deadlines are flagged for attorney review before staff are notified, ensuring legal accuracy.",
  },
];

export default function LegalImmigrationPage() {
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
                    Miss a Deadline.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Lose the Case.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle client intake, document checklists, status updates, and deadline tracking —
                    so your firm never misses a filing window and clients stay informed without your staff drowning in
                    administrative tasks. Firms using our automation have reduced missed deadlines by 85%.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Firm Assessment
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
                      <Scale className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Case Intelligence</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Cases</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">47</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[83%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">12</p>
                          <p className="text-xs text-slate-600">Upcoming Deadlines</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">0</p>
                          <p className="text-xs text-slate-600">Missed This Month</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Next Critical Deadline</p>
                        <p className="text-lg font-semibold text-slate-900">Smith v. USCIS — Response due in 14 days</p>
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
                  Automation Built for Legal Practice
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From intake to case closure, our AI agents handle the administrative burden that consumes
                  billable hours — so attorneys can focus on legal work, not paperwork.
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
                  What Firms See After 90 Days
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
                What&apos;s Your Current Deadline Miss Rate?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free firm automation assessment and get a complete audit of your current
                intake, deadline tracking, and client communication processes.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Firm Assessment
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

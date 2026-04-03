import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Stethoscope, Calendar, CreditCard, Bell, ClipboardList, Phone, Mail, Clock, CheckCircle2, Users } from "lucide-react";

const workflows = [
  { name: "Patient Intake", description: "Automated form collection, insurance verification, and chart prep before the first appointment", icon: ClipboardList },
  { name: "Appointment Reminders", description: "Multi-channel reminders via SMS, email, and WhatsApp reducing no-shows by up to 65%", icon: Calendar },
  { name: "Billing & Collections", description: "Automated billing notifications, payment plan reminders, and outstanding balance outreach", icon: CreditCard },
  { name: "Care Gap Outreach", description: "Proactive outreach for preventive screenings, vaccinations, and follow-up appointments", icon: Bell },
  { name: "Patient Communication", description: "AI-powered responses to common patient questions about hours, services, and providers", icon: Phone },
  { name: "Post-Visit Follow-Up", description: "Automated check-ins, satisfaction surveys, and care instructions delivery", icon: CheckCircle2 },
];

const results = [
  { metric: "65%", label: "Reduction in no-show rates" },
  { metric: "3.2×", label: "More appointments booked" },
  { metric: "91%", label: "Patient satisfaction score" },
  { metric: "40hrs", label: "Staff hours saved per month" },
];

const faqs = [
  {
    question: "How does AI handle patient privacy and HIPAA compliance?",
    answer: "All AI workflows are configured with HIPAA safeguards. Patient data is encrypted in transit and at rest. Our systems do not store PHI beyond what's needed for the automation, and all vendor relationships are covered by appropriate Business Associate Agreements (BAAs).",
  },
  {
    question: "Can the AI agent handle scheduling changes and cancellations?",
    answer: "Yes. The AI can check real-time availability, offer alternative slots, process cancellations, and update your practice management system accordingly. Complex scheduling scenarios are escalated to front desk staff.",
  },
  {
    question: "What EMR/Practice Management systems do you integrate with?",
    answer: "We integrate with all major systems including Epic, Cerner, Dentrix, Eaglesoft, CharmHealth, and generic HL7/FHIR APIs. Integration complexity varies — we assess your stack during discovery.",
  },
  {
    question: "How long does implementation typically take?",
    answer: "A full patient automation workflow typically takes 3-4 weeks: Week 1 for discovery and integration mapping, Week 2 for build, Week 3 for testing, Week 4 for go-live and training.",
  },
];

export default function HealthcarePage() {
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
                    Your Patients Wait.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Your Staff Doesn&apos;t Have To.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle patient intake, appointment reminders, billing outreach, and care gap identification
                    — so your staff focuses on care, not administration. Practices using our automation see 65% fewer no-shows
                    and recover 40+ hours of staff time monthly.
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
                      <Stethoscope className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Care Automation Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Today&apos;s Appointments</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">24</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[92%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">4</p>
                          <p className="text-xs text-slate-600">No-shows prevented</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">18</p>
                          <p className="text-xs text-slate-600">Reminders sent</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Care gap outreach</p>
                        <p className="text-lg font-semibold text-slate-900">12 patients flagged for flu shots</p>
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
                  Automation for Every Care Touchpoint
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first contact to post-visit follow-up, our AI agents handle the administrative work
                  so your clinical staff can focus on patient outcomes.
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
                  Measurable Impact on Practice Operations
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
                How Many Hours Is Your Staff Spending on Reminders?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free practice automation assessment and see exactly where AI can reclaim time for your staff and
                improve outcomes for your patients.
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

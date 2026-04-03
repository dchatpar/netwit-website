import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Database, RefreshCcw, Bell, CheckCircle2, FileText, Zap } from "lucide-react";

const capabilities = [
  { title: "Bi-Directional Sync", description: "Keep all your tools in sync — CRM, help desk, marketing automation, and analytics always current", icon: RefreshCcw },
  { title: "Automated Data Entry", description: "AI captures contact details, company data, and interaction notes from emails, calls, and meetings automatically", icon: Database },
  { title: "Workflow Triggers", description: "Configure action triggers based on CRM field changes — no-code automation for complex business rules", icon: Zap },
  { title: "Notification Routing", description: "Right person, right time — alerts routed based on ownership rules, deal stage, and team capacity", icon: Bell },
  { title: "Audit Logging", description: "Complete activity history tracked automatically — who did what and when, for compliance and coaching", icon: FileText },
  { title: "Duplicate Detection", description: "AI identifies and merges duplicate records, keeping your CRM clean without manual cleanup", icon: CheckCircle2 },
];

const results = [
  { metric: "94%", label: "CRM data completeness score" },
  { metric: "67%", label: "Reduction in admin time" },
  { metric: "3.1×", label: "More deals logged per rep" },
  { metric: "45min", label: "Daily time saved per sales rep" },
];

const faqs = [
  {
    question: "Which CRMs do you integrate with?",
    answer: "We integrate with Salesforce, HubSpot, Pipedrive, Zoho, Microsoft Dynamics, and generic CRM webhooks. Our integration layer handles custom objects, fields, and workflows specific to your CRM configuration.",
  },
  {
    question: "How does automated data entry work?",
    answer: "The AI reads emails, calendar invites, call transcripts, and support tickets — then extracts relevant information (contact details, company info, deal updates, next steps) and writes it to your CRM automatically. No manual copy-pasting required.",
  },
  {
    question: "What happens if the AI makes an incorrect entry?",
    answer: "All AI-generated entries are logged as suggestions that reps can approve or correct with one click. Corrections train the AI to be more accurate over time. High-confidence entries can be set to auto-approve for maximum automation.",
  },
  {
    question: "Can you handle complex deal stages and custom objects?",
    answer: "Yes. We map to your specific CRM data model — custom objects, deal stages, pipeline stages, and relationship hierarchies are all supported. Automation rules adapt to your business logic, not the other way around.",
  },
];

export default function CRMAutomationPage() {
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
                  <Badge variant="cyan" className="mb-4">CORE SERVICE</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Your CRM.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Finally, Accurate.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that automatically capture, enrich, and update your CRM — eliminating manual data entry, keeping
                    records current, and triggering workflows at the right moment. Sales teams using our CRM automation
                    achieve 94% data completeness and save 45 minutes per rep daily.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book CRM Audit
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
                      <Database className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">CRM Activity Feed</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-blue-600 font-medium">AI Captured</span>
                          <CheckCircle2 className="w-4 h-4 text-teal-600" />
                        </div>
                        <p className="text-slate-900 text-sm">Call with Sarah Chen — Acme Corp. Updated deal stage: Proposal. Next step: Demo scheduled for Friday.</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600">Contact Created</span>
                          <CheckCircle2 className="w-4 h-4 text-teal-600" />
                        </div>
                        <p className="text-slate-900 text-sm">New lead from website form — David Park, CTO at TechStart Inc. Auto-enriched with company data.</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600">Workflow Triggered</span>
                          <Zap className="w-4 h-4 text-cyan-600" />
                        </div>
                        <p className="text-slate-900 text-sm">Deal &gt;$50K — Manager notified for approval. Follow-up sequence started.</p>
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
                  A CRM That Runs Itself
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Stop relying on reps to manually update the CRM. Our AI keeps your CRM alive —
                  capturing activity, enriching data, and triggering actions automatically.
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
                  Sales Teams See the Difference Immediately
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
                How Accurate Is Your CRM Data Right Now?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free CRM audit and see exactly where data is falling through the cracks —
                and how AI can fix it automatically.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book CRM Audit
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

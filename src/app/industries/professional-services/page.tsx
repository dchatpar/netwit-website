import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Briefcase, Calendar, CheckCircle2, FileText, MessageSquare, Clock, TrendingUp } from "lucide-react";

const workflows = [
  { name: "Client Intake", description: "Automated collection of project requirements, scope details, and preliminary assessments", icon: Briefcase },
  { name: "Project Kickoff", description: "AI-powered kickoff sequences with welcome materials, team introductions, and milestone planning", icon: Calendar },
  { name: "Milestone Tracking", description: "Automated deadline tracking with proactive alerts and stakeholder updates", icon: Clock },
  { name: "Status Reporting", description: "AI-generated project status reports delivered to clients on configurable schedules", icon: FileText },
  { name: "Client Communication", description: "AI-powered responses to project questions, change requests, and scope clarifications", icon: MessageSquare },
  { name: "Renewal Management", description: "Automated renewal outreach, contract reviews, and expansion conversations", icon: TrendingUp },
];

const results = [
  { metric: "56%", label: "Reduction in project delays" },
  { metric: "3.1×", label: "More clients managed per partner" },
  { metric: "78%", label: "Faster project kickoff time" },
  { metric: "45hrs", label: "Admin time saved per project" },
];

const faqs = [
  {
    question: "What types of professional services do you support?",
    answer: "We support all project-based services: consulting, marketing agencies, accounting firms, architectural practices, IT services, and legal consulting. The workflows are adapted to each firm&apos;s project lifecycle and client communication style.",
  },
  {
    question: "How does milestone tracking work?",
    answer: "The AI pulls project milestones from your project management tool or parses them from contracts and statements of work. As deadlines approach, it triggers automated reminders to your team and status updates to clients — reducing the manual tracking burden.",
  },
  {
    question: "Can the AI handle scope change requests?",
    answer: "The AI can acknowledge and categorize scope change requests, gather required information, and route them to the appropriate team member for approval. It never approves changes autonomously — all decisions are human-led with AI providing analysis and context.",
  },
  {
    question: "How do you integrate with project management tools?",
    answer: "We integrate with Asana, Monday.com, Jira, ClickUp, Smartsheet, and generic project management webhooks. We can also work with spreadsheets or document-based milestone tracking for firms without formal PM systems.",
  },
];

export default function ProfessionalServicesPage() {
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
                    More Projects.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Less Overhead.
                    </span>
                    <br />
                    Better Results.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle client intake, project kickoff, milestone tracking, and client communication —
                    so your team focuses on delivering work, not managing administrative touchpoints. Professional services
                    firms using our automation manage 3.1× more clients per partner with 56% fewer project delays.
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
                      <Briefcase className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Project Intelligence</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Projects</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">18</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[78%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">4</p>
                          <p className="text-xs text-slate-600">Upcoming Milestones</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">0</p>
                          <p className="text-xs text-slate-600">Delayed Projects</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Next Deadline</p>
                        <p className="text-lg font-semibold text-slate-900">Meridian branding — Final delivery in 3 days</p>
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
                  Automation for Project-Based Services
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first client contact to project closeout, our AI agents handle the
                  administrative coordination that consumes billable hours.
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
                How Many Projects Are Your Partners Managing?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free professional services automation assessment and see exactly where AI can
                scale your capacity without scaling your overhead.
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

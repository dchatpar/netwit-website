import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Timeline } from "@/components/ui/Timeline";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, CheckCircle2, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works | 5-Phase AI Automation Process",
  description:
    "Discover Netwit's proven 5-phase methodology: Discover & Audit, Architect, Build & Configure, Test & Validate, and Deploy & Manage. From kickoff to live agents in 4 weeks.",
  alternates: {
    canonical: "https://netwit.ca/how-it-works",
  },
  openGraph: {
    title: "How It Works | Netwit AI Automation",
    description:
      "Our proven 5-phase methodology takes you from discovery to live AI agents in 4 weeks.",
    url: "https://netwit.ca/how-it-works",
  },
};

const phases = [
  {
    step: 1,
    title: "Discover & Audit",
    duration: "Week 1",
    description:
      "We begin with a comprehensive process mapping workshop where we document your existing workflows, identify bottlenecks, and model the ROI of potential automation opportunities. Through stakeholder interviews and data analysis, we score each automation use case by impact and feasibility.",
    deliverables: [
      "Process Audit Report",
      "ROI Model",
      "Automation Opportunity Matrix",
      "Stakeholder Interview Summary",
    ],
    icon: "🔍",
  },
  {
    step: 2,
    title: "Architect",
    duration: "Week 2",
    description:
      "Our architects design your multi-agent system from the ground up. We define data flows between agents, establish trigger conditions and decision branches, set up escalation rules for edge cases, and ensure compliance requirements are met at every checkpoint.",
    deliverables: [
      "System Architecture Document",
      "Agent Blueprint",
      "Data Flow Diagram",
      "Escalation Matrix",
    ],
    icon: "🏗️",
  },
  {
    step: 3,
    title: "Build & Configure",
    duration: "Week 3",
    description:
      "Our engineers construct your agents on our enterprise workflow platform. We connect all necessary APIs, implement custom logic for your specific business rules, configure communication channels (email, SMS, WhatsApp), and set up test data for validation.",
    deliverables: [
      "Staging Environment",
      "Test Plan",
      "API Integration Documentation",
      "Channel Configuration",
    ],
    icon: "🔧",
  },
  {
    step: 4,
    title: "Test & Validate",
    duration: "Week 4",
    description:
      "Quality is non-negotiable. We run comprehensive stress tests, simulate edge-case scenarios, conduct human-in-loop reviews, perform security audits, and benchmark performance. Nothing goes live until it meets our standards.",
    deliverables: [
      "QA Report",
      "Security Audit",
      "Performance Benchmarks",
      "Sign-off Checklist",
    ],
    icon: "✅",
  },
  {
    step: 5,
    title: "Deploy & Manage",
    duration: "Ongoing",
    description:
      "Go live with confidence. We provide 24/7 monitoring, real-time dashboards, an onboarding session for your team, first 30-day check-in, monthly optimization cycles, and quarterly strategy reviews. Your agents are always performing at peak efficiency.",
    deliverables: [
      "Live Agents",
      "Monitoring Dashboard",
      "Managed Ops Plan",
      "Quarterly Strategy Reviews",
    ],
    icon: "🚀",
  },
];

const faqs = [
  {
    question: "How long does it take to deploy AI agents?",
    answer:
      "Our typical timeline is 4 weeks from kickoff to live deployment. Week 1 focuses on discovery and audit, Week 2 on architecture, Week 3 on build, and Week 4 on testing and deployment. For complex enterprise systems, timeline may extend to 6-8 weeks.",
  },
  {
    question: "What does the discovery phase involve?",
    answer:
      "The discovery phase includes a process mapping workshop, bottleneck identification, ROI modeling, and stakeholder interviews. We analyze your existing workflows, systems, and pain points to identify the highest-impact automation opportunities. The deliverable is a comprehensive Process Audit Report with an ROI Model.",
  },
  {
    question: "Do you work with our existing tools and systems?",
    answer:
      "Yes. We integrate with your existing tech stack including CRM systems (Salesforce, HubSpot, Pipedrive), email platforms (Gmail, Outlook, SendGrid), messaging apps (WhatsApp, SMS), calendar systems (Google Calendar, Outlook), and cloud platforms (AWS, Azure, GCP). We don't require you to change your existing tools.",
  },
  {
    question: "What happens after the agents are deployed?",
    answer:
      "Our Managed AI Ops service ensures your agents are always performing optimally. This includes 24/7 monitoring, a real-time performance dashboard, monthly optimization reports, incident response with defined SLAs, agent retraining as needed, and quarterly strategy reviews to evolve your automation as your business grows.",
  },
  {
    question: "How do you handle security and compliance?",
    answer:
      "Security is foundational to our architecture. We implement end-to-end encryption, role-based access controls, comprehensive audit logs, and comply with PIPEDA, GDPR, and HIPAA requirements where applicable. We can also provide SOC 2 documentation for enterprise customers.",
  },
  {
    question: "What's the cost of AI automation?",
    answer:
      "Costs vary based on the complexity and number of agents, integration requirements, and the level of managed services you choose. We offer flexible pricing models including project-based and monthly retainer options. We also help clients access Canadian government grants (CDAP, IRAP) that can offset implementation costs.",
  },
  {
    question: "Can we start with a single process and expand?",
    answer:
      "Absolutely. Many clients start with a single high-impact workflow (like lead follow-up or appointment reminders) and expand once they see results. Our architecture is designed for incremental deployment — you can add agents and capabilities over time without disrupting existing automations.",
  },
  {
    question: "What if an agent makes a mistake?",
    answer:
      "Our agents include human-in-the-loop checkpoints for critical decisions. Agents are designed with confidence thresholds — low-confidence responses are escalated to humans. We also implement feedback loops so agents learn from corrections and improve over time.",
  },
  {
    question: "Do you offer a trial or pilot program?",
    answer:
      "Yes. We offer a 30-day pilot program where we deploy agents for one specific workflow, monitor performance, and demonstrate ROI before committing to a full engagement. This allows you to experience the value firsthand with minimal risk.",
  },
  {
    question: "What kind of support do you provide during implementation?",
    answer:
      "During implementation, you have a dedicated project manager and technical lead who provide weekly status updates. We conduct bi-weekly review sessions and provide documentation for all systems. After launch, your dedicated account manager is your single point of contact for all ongoing needs.",
  },
  {
    question: "How do you measure success?",
    answer:
      "We establish KPIs at project kickoff based on your business objectives. Common metrics include: time saved (hours/week), lead volume increase (%), response time reduction, conversion rate improvement, cost reduction, and customer satisfaction scores. We track these monthly and report against baselines.",
  },
  {
    question: "What's the commitment period for Managed AI Ops?",
    answer:
      "Our standard Managed AI Ops agreement is 12 months with monthly billing. This allows us to properly optimize and evolve your agents over time. Shorter terms may be available at premium pricing. We find that clients who commit longer see better results as agents continue to learn and improve.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Our Process</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                From Idea to Autonomous Operation
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                A structured 5-phase methodology that takes you from discovery to live agents in weeks,
                not months. Every step designed for confidence and results.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-cyan-600" />
                  <span>4 weeks to production</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>95% client retention</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>No hidden costs</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Timeline steps={phases} />
          </div>
        </section>

        {/* Phase Details */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Detailed Breakdown</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  What Happens in Each Phase
                </h2>
              </div>
            </AnimatedSection>

            <div className="space-y-8">
              {phases.map((phase, index) => (
                <AnimatedSection key={phase.step} delay={index * 100}>
                  <div className="grid md:grid-cols-3 gap-8 p-8 bg-white border border-slate-200 rounded-3xl">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">{phase.icon}</span>
                        <Badge variant="cyan">{phase.duration}</Badge>
                      </div>
                      <h3 className="text-2xl font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                        Phase {phase.step}: {phase.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {phase.description}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-sm font-medium text-cyan-600 mb-4 font-[var(--font-jetbrains)] uppercase tracking-wider">
                        Deliverables
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {phase.deliverables.map((deliverable) => (
                          <div key={deliverable} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                            <span className="text-sm text-slate-900">{deliverable}</span>
                          </div>
                        ))}
                      </div>
                    </div>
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
                    className="bg-white border border-slate-200 rounded-2xl px-6"
                  >
                    <AccordionTrigger className="text-left text-slate-900 hover:text-cyan-600 transition-colors py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 pb-5 leading-relaxed">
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
                Ready to Start Your Discovery?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a 60-minute AI audit and let&apos;s map your automation opportunities together.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Your Free AI Audit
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

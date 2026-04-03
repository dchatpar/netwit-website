import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, CheckCircle2, BrainCircuit, Network, Shield, Clock, Database } from "lucide-react";

const features = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-blue-600" />,
    title: "Reasoning",
    description: "Agents analyze situations, evaluate options, and make decisions based on your business logic.",
  },
  {
    icon: <Network className="w-8 h-8 text-cyan-600" />,
    title: "Orchestration",
    description: "Multiple agents work together, sharing context and coordinating actions across workflows.",
  },
  {
    icon: <Clock className="w-8 h-8 text-teal-600" />,
    title: "Continuous Operation",
    description: "Agents run 24/7, handling events and tasks without human intervention.",
  },
  {
    icon: <Shield className="w-8 h-8 text-purple-600" />,
    title: "Human-in-the-Loop",
    description: "Critical decisions can be routed to humans for approval when confidence is low.",
  },
];

const components = [
  { name: "Triggers", description: "Event-based activations from emails, forms, API calls, or schedules", example: "New form submission" },
  { name: "Condition Branches", description: "Logic gates that route workflow based on data values", example: "Lead score > 80" },
  { name: "Agent Lanes", description: "Parallel execution paths for independent tasks", example: "Email + SMS simultaneously" },
  { name: "Escalation Gates", description: "Handoff points to human reviewers for edge cases", example: "High-value deal" },
  { name: "Error Handling", description: "Retry logic and fallback procedures for failures", example: "API timeout retry" },
  { name: "Notification Layers", description: "Real-time alerts for stakeholders", example: "Slack notification" },
  { name: "Reporting Endpoints", description: "Data capture for analytics and compliance", example: "Activity logging" },
];

const sampleWorkflow = [
  { agent: "Lead Scout", action: "Discovers new prospect from data sources", status: "complete" },
  { agent: "Qualifier", action: "Scores lead against ICP criteria", status: "complete" },
  { agent: "Enrichment Agent", action: "Appends company and contact data", status: "complete" },
  { agent: "CRM Sync", action: "Creates/updates contact record", status: "active" },
  { agent: "Outreach", action: "Sends personalized email sequence", status: "pending" },
  { agent: "Scheduler", action: "Books meeting if response received", status: "pending" },
  { agent: "Reporter", action: "Logs activity and updates dashboard", status: "pending" },
];

const timeline = [
  { week: "Week 1", phase: "Discovery", tasks: ["Process mapping workshop", "Bottleneck identification", "ROI modeling"] },
  { week: "Week 2", phase: "Architecture", tasks: ["System design", "Data flow mapping", "Integration planning"] },
  { week: "Week 3", phase: "Build", tasks: ["Agent construction", "API connections", "Channel setup"] },
  { week: "Week 4", phase: "Test & Deploy", tasks: ["QA testing", "Security audit", "Go-live"] },
];

const faqs = [
  {
    question: "What makes agentic workflow different from traditional automation?",
    answer: "Traditional automation follows fixed rules: if X happens, do Y. Agentic workflows add reasoning, memory, and decision-making. Agents can evaluate context, choose between options, learn from outcomes, and handle exceptions autonomously — without pre-programmed rules for every scenario.",
  },
  {
    question: "How many agents can you deploy?",
    answer: "There's no hard limit. Our systems can orchestrate anywhere from 2-3 agents working together to dozens of agents handling complex enterprise operations. Most clients start with 3-5 agents and expand over time.",
  },
  {
    question: "What happens if an agent makes a wrong decision?",
    answer: "Our agents include confidence thresholds — low-confidence decisions are automatically escalated to humans. We also implement feedback loops where human corrections improve future agent performance. The system learns from mistakes.",
  },
  {
    question: "How long does it take to build an agentic workflow?",
    answer: "A typical multi-agent workflow takes 4 weeks: Week 1 for discovery, Week 2 for architecture, Week 3 for build, Week 4 for testing and deployment. More complex systems may take 6-8 weeks.",
  },
];

export default function AgenticWorkflowDesignPage() {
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
                  <Badge variant="cyan" className="mb-4">FLAGSHIP SERVICE</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    We Design the Brain<br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Behind Your Operations.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    Multi-agent systems that think, decide, and execute autonomously. Our flagship
                    service for enterprises ready to transform from simple automation to intelligent operations.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Workflow Audit
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/how-it-works">
                      <Button variant="outline" size="lg">
                        See Our Process
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <BrainCircuit className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Agentic Workflow</span>
                    </div>
                    <div className="space-y-3">
                      {sampleWorkflow.map((step) => (
                        <div
                          key={step.agent}
                          className={`flex items-center gap-4 p-3 rounded-xl ${
                            step.status === "complete"
                              ? "bg-[rgba(0,255,209,0.1)]"
                              : step.status === "active"
                              ? "bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)]"
                              : "bg-slate-100"
                          }`}
                        >
                          <div
                            className={`w-3 h-3 rounded-full ${
                              step.status === "complete"
                                ? "bg-teal-600"
                                : step.status === "active"
                                ? "bg-[#0057FF] animate-pulse"
                                : "bg-white/20"
                            }`}
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">{step.agent}</p>
                            <p className="text-xs text-slate-600">{step.action}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* What is Agentic Workflow */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">The Difference</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  What Makes It Agentic?
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Traditional automation follows rules. Agentic AI thinks, decides, and adapts.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={index * 100}>
                  <div className="p-6 h-full bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl">
                    <div className="mb-4">{feature.icon}</div>
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* What We Build */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Architecture</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  What We Build
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {components.map((component, index) => (
                <AnimatedSection key={component.name} delay={index * 50}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <Database className="w-5 h-5 text-cyan-600" />
                      <h3 className="font-semibold font-[var(--font-syne)] text-slate-900">
                        {component.name}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 mb-3">{component.description}</p>
                    <p className="text-xs text-teal-600 font-[var(--font-jetbrains)]">
                      Example: {component.example}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Timeline</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  4 Weeks to Live Agents
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-4 gap-6">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.week} delay={index * 100}>
                  <div className="relative p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl">
                    <Badge variant="cyan" className="mb-4">{item.week}</Badge>
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-3">
                      {item.phase}
                    </h3>
                    <ul className="space-y-2">
                      {item.tasks.map((task) => (
                        <li key={task} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                          {task}
                        </li>
                      ))}
                    </ul>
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
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Tell Us Your Messiest Process.
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                We&apos;ll show you how to automate it with intelligent agents that handle it autonomously.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Workflow Audit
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

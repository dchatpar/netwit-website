import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Headphones, AlertTriangle, RefreshCcw, BarChart3, Clock, CheckCircle2 } from "lucide-react";

const capabilities = [
  { title: "24/7 Monitoring", description: "Real-time observability into every AI agent — performance, errors, costs, and quality metrics always visible", icon: AlertTriangle },
  { title: "Incident Response", description: "Dedicated AI ops team responds to alerts, diagnoses issues, and implements fixes — typically in under 15 minutes", icon: Clock },
  { title: "Continuous Optimization", description: "Ongoing tuning of prompts, routing logic, and model selection based on production performance data", icon: RefreshCcw },
  { title: "Cost Governance", description: "Budget controls, spend alerts, and optimization recommendations to keep AI costs predictable", icon: BarChart3 },
  { title: "Weekly Reporting", description: "Executive summaries of AI performance, ROI metrics, and optimization recommendations delivered weekly", icon: CheckCircle2 },
  { title: "Dedicated AI Engineer", description: "Named engineer who knows your systems, your workflows, and your business — on-demand", icon: Headphones },
];

const results = [
  { metric: "15min", label: "Average incident response time" },
  { metric: "99.9%", label: "AI system uptime maintained" },
  { metric: "40%", label: "Ongoing cost reduction" },
  { metric: "4.8/5", label: "Client satisfaction rating" },
];

const faqs = [
  {
    question: "What does managed AI ops actually mean?",
    answer: "It means we manage everything operational so you don&apos;t have to. This includes monitoring your AI agents 24/7, responding to incidents within minutes, continuously optimizing performance, controlling costs, and providing regular reporting. You get the output of a full-time AI ops team without the headcount.",
  },
  {
    question: "What happens when something goes wrong with our AI agents?",
    answer: "Our monitoring systems detect issues before they become user-facing problems. When an incident occurs, our ops team diagnoses the root cause, implements a fix or workaround, and provides a post-mortem. Average response time is 15 minutes, and most issues are resolved before you&apos;d even know they happened.",
  },
  {
    question: "How do you optimize costs over time?",
    answer: "We continuously analyze your AI usage patterns — which models are used, when, for what tasks, and at what cost. We identify opportunities to route to cheaper models, implement caching strategies, compress prompts, and right-size infrastructure. Most clients see 30-40% cost reduction in the first 90 days.",
  },
  {
    question: "Do we still need internal AI expertise?",
    answer: "You need someone who understands your business logic and can define what success looks like. The technical complexity of running AI in production — monitoring, incident response, optimization, infrastructure — is what we handle. Think of us as an extension of your team, not a replacement for your AI expertise.",
  },
];

export default function ManagedAIOpsPage() {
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
                  <Badge variant="cyan" className="mb-4">OPERATIONS</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Your AI Works.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      We Make Sure It Keeps Working.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    Managed AI operations — 24/7 monitoring, incident response, continuous optimization, and cost governance
                    — so your team focuses on building AI capabilities while we keep everything running in production.
                    15-minute response times and 99.9% uptime maintained.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Talk to AI Ops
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
                      <Headphones className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">AI Ops Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Agents</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">8</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[100%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">99.9%</p>
                          <p className="text-xs text-slate-600">Uptime (30d)</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">15min</p>
                          <p className="text-xs text-slate-600">Avg Response</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Incident This Week</p>
                        <p className="text-lg font-semibold text-slate-900">Resolved: Latency spike in agent-3 · Root cause: model timeout</p>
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
                  Everything Your AI Needs to Run 24/7
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Production AI isn&apos;t &quot;set and forget.&quot; It needs active management to stay fast, reliable, and cost-effective.
                  That&apos;s what our managed ops service provides.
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
                  The Numbers Behind Reliable AI Operations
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
                Who&apos;s Watching Your AI Right Now?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a conversation with our AI ops team and see what&apos;s really happening
                in your production AI systems — and what we can do about it.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Talk to AI Ops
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

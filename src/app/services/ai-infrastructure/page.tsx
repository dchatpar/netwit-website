import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Server, Shield, Zap, Cloud, Activity, Database } from "lucide-react";

const capabilities = [
  { title: "LLM Gateway", description: "Unified API layer across OpenAI, Anthropic, Google, and open-source models with automatic failover and cost optimization", icon: Server },
  { title: "Vector Database", description: "Production-grade vector storage and retrieval for RAG pipelines, semantic search, and knowledge management", icon: Database },
  { title: "Model Routing", description: "Intelligent request routing based on task type, cost, latency, and availability requirements", icon: Zap },
  { title: "Observability", description: "Complete logging, tracing, and monitoring for every AI interaction — latency, cost, quality, and errors", icon: Activity },
  { title: "Security & Compliance", description: "SOC 2 Type II compliant infrastructure, PII detection and masking, audit trails for every AI decision", icon: Shield },
  { title: "Auto-Scaling", description: "Infrastructure that scales with your usage — from prototype to production traffic without re-architecture", icon: Cloud },
];

const results = [
  { metric: "99.9%", label: "Uptime SLA guarantee" },
  { metric: "60%", label: "Reduction in LLM costs" },
  { metric: "3×", label: "Faster AI response times" },
  { metric: "<50ms", label: "P99 latency at scale" },
];

const faqs = [
  {
    question: "What makes this different from using OpenAI directly?",
    answer: "Direct API access leaves you exposed to rate limits, model deprecations, and cost volatility. Our infrastructure layer adds intelligent routing (sending simple tasks to cheaper models), automatic failover (seamlessly switching providers when one goes down), and complete observability (knowing exactly what every AI dollar is buying).",
  },
  {
    question: "How do you reduce AI costs?",
    answer: "We use task-aware model routing — simple classification tasks go to lightweight models at 1/10th the cost, while complex reasoning uses frontier models. We also implement response caching for repeated queries, batch processing for non-real-time workloads, and prompt compression to reduce token counts.",
  },
  {
    question: "What happens when an AI provider goes down?",
    answer: "Our gateway automatically detects provider degradation and fails over to an alternative within milliseconds — with zero code changes from your side. We maintain hot standby capacity across multiple providers so you&apos;re never caught flat-footed.",
  },
  {
    question: "Is the infrastructure SOC 2 compliant?",
    answer: "Yes. Our infrastructure is SOC 2 Type II certified with annual penetration testing. We implement end-to-end encryption, PII detection and masking, comprehensive audit logging, and role-based access controls. We can sign BAAs for healthcare clients and provide detailed compliance documentation.",
  },
];

export default function AIInfrastructurePage() {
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
                  <Badge variant="cyan" className="mb-4">FOUNDATIONAL</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    The AI Stack
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Your Agents Run On.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    Enterprise-grade AI infrastructure — model routing, vector storage, observability, and security — that
                    makes your agents fast, reliable, and cost-efficient. We handle the plumbing so your team builds the
                    intelligence. 60% lower AI costs, 99.9% uptime, and sub-50ms latency at any scale.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        See Infrastructure
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg">
                        Architecture Docs
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <Server className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">AI Gateway Status</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">System Health</span>
                          <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-medium">Operational</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[99.9%] bg-teal-500 rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">12ms</p>
                          <p className="text-xs text-slate-600">Avg Latency</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">99.9%</p>
                          <p className="text-xs text-slate-600">Uptime (30d)</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Active Model Routing</p>
                        <p className="text-lg font-semibold text-slate-900">4 providers · 8 models · auto-failover</p>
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
                  Built for Production AI at Scale
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  The infrastructure layer that turns AI prototypes into production systems —
                  with the reliability, observability, and cost controls that enterprise demands.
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
                  Infrastructure That Pays for Itself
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
                Build on Infrastructure That Won&apos;t Let You Down
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book an infrastructure assessment and see exactly where your AI stack
                can be faster, cheaper, and more reliable.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  See Infrastructure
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

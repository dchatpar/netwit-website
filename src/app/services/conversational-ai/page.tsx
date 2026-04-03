import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, MessageSquare, Brain, Phone, Globe, Shield, Zap } from "lucide-react";

const capabilities = [
  { title: "Natural Language Understanding", description: "Understands context, intent, and sentiment across thousands of simultaneous conversations — not just keyword matching", icon: Brain },
  { title: "Omnichannel Deployment", description: "Deploy across your website, WhatsApp, SMS, email, Instagram, Facebook, and voice — one brain, every channel", icon: Globe },
  { title: "CRM Integration", description: "Every conversation enriches your CRM with leads, deal updates, and customer intelligence automatically", icon: Zap },
  { title: "Escalation Intelligence", description: "Knows when to hand off to humans — with full context preserved so customers never repeat themselves", icon: Phone },
  { title: "Brand Voice Training", description: "Learns your brand&apos;s tone, products, and policies to respond in your voice — not generic chatbot responses", icon: MessageSquare },
  { title: "Compliance Guardrails", description: "Built-in PII handling, regulatory awareness (TCPA, GDPR, CCPA), and audit logging for regulated industries", icon: Shield },
];

const results = [
  { metric: "89%", label: "Resolution rate without human handoff" },
  { metric: "12×", label: "More conversations handled per agent" },
  { metric: "4.7/5", label: "Average customer satisfaction score" },
  { metric: "3min", label: "Average response time vs 2+ hours" },
];

const faqs = [
  {
    question: "How does the AI handle conversations it doesn&apos;t understand?",
    answer: "When confidence is low, the AI gracefully escalates to a human agent with the full conversation context preserved. We also implement continuous learning — human corrections improve future responses. Over time, the AI handles an increasing percentage of interactions autonomously.",
  },
  {
    question: "Can the AI handle multiple languages?",
    answer: "Yes. The conversational AI supports 40+ languages with native-quality understanding and responses. It can also detect language mid-conversation and switch dynamically. Multi-language deployments are handled by a single agent instance.",
  },
  {
    question: "How do you prevent the AI from giving incorrect information?",
    answer: "Our conversational AI is grounded in your knowledge base — product documentation, FAQs, policies, and past support tickets. Responses are generated from verified sources, not open-ended training. We also implement answer confidence scoring and can flag low-confidence responses for human review.",
  },
  {
    question: "What platforms can the AI be deployed on?",
    answer: "The AI deploys as a widget on your website, integrates with WhatsApp Business, SMS (via Twilio or similar), email, Instagram DMs, Facebook Messenger, and voice (via telephony integration). All channels share the same brain and context.",
  },
];

export default function ConversationalAIPage() {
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
                  <Badge variant="cyan" className="mb-4">HIGH DEMAND</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Your Customers
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Don&apos;t Wait for Answers.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI conversational agents that understand context, maintain memory across interactions, and resolve
                    customer questions 24/7 — on your website, WhatsApp, SMS, email, and voice. With an 89% resolution
                    rate without human escalation, your team focuses on complex cases while AI handles the volume.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        See a Demo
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
                      <MessageSquare className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Live Conversation</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Customer</p>
                        <p className="text-slate-900">I need to change my subscription plan</p>
                      </div>
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <p className="text-sm text-blue-600 mb-1">AI Assistant</p>
                        <p className="text-slate-900">I can help with that! You&apos;re currently on the Pro plan. I can move you to Starter or Enterprise. Which would you prefer?</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Customer</p>
                        <p className="text-slate-900">Starter, and can you prorate the difference?</p>
                      </div>
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <p className="text-sm text-blue-600 mb-1">AI Assistant</p>
                        <p className="text-slate-900">Done! You&apos;re now on the Starter plan. The $24 prorated credit will appear on your next invoice. Anything else I can help with?</p>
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
                  Not a Chatbot. A Conversational Brain.
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Unlike scripted chatbots, our conversational AI understands nuance, maintains context,
                  and learns from every interaction to get smarter over time.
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
                  Real Results from Conversational AI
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
                Ready to Automate Your Customer Conversations?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a conversational AI demo and see how AI can handle 80%+ of your customer
                interactions without a single human intervention.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  See a Demo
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

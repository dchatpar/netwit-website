import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Phone, Calendar, CreditCard, Mic, PhoneCall, Brain } from "lucide-react";

const capabilities = [
  { title: "Natural Voice", description: "Human-quality TTS with emotion, pauses, and natural inflection — not robotic text-to-speech", icon: Mic },
  { title: "Real-Time AI", description: "Conversational AI that responds in real-time — no pre-recorded prompts, no awkward delays", icon: Brain },
  { title: "Call Handling", description: "Full inbound call management — FAQ answering, appointment scheduling, order status, and routing", icon: Phone },
  { title: "Outbound Dialing", description: "AI-powered outbound campaigns for reminders, follow-ups, and survey collection at scale", icon: PhoneCall },
  { title: "CRM Integration", description: "Every call outcome logged, transcribed, and enriched in your CRM automatically", icon: Calendar },
  { title: "Payment Processing", description: "Secure payment collection over the phone with PCI-compliant voice authentication", icon: CreditCard },
];

const results = [
  { metric: "24/7", label: "Coverage without human staff" },
  { metric: "89%", label: "Call resolution without transfer" },
  { metric: "78%", label: "Reduction in call handling costs" },
  { metric: "4.6/5", label: "Caller satisfaction rating" },
];

const faqs = [
  {
    question: "How natural does the voice AI sound?",
    answer: "Our voice AI uses the latest neural TTS engines with emotion modeling, natural pauses, and conversational rhythm. In blind tests, callers cannot reliably distinguish our AI from human agents in standard interaction scenarios. For complex or sensitive situations, seamless handoff to humans is always available.",
  },
  {
    question: "What happens when the AI can&apos;t understand someone?",
    answer: "The AI has multiple recovery strategies — asking for clarification, offering to spell words, repeating back what it understood for confirmation. When confidence is too low, it gracefully hands off to a human agent with the full transcript and context. Escalation is seamless and the caller never feels abandoned.",
  },
  {
    question: "Can the AI handle calls in multiple languages?",
    answer: "Yes. The voice AI supports 40+ languages with natural accent adaptation. It can also handle code-switching mid-call when callers switch languages. For bilingual markets, the AI can offer service in either language based on caller preference.",
  },
  {
    question: "How does voice AI compare to IVR systems?",
    answer: "Traditional IVR is menu-based — callers navigate predetermined options and often get stuck or frustrated. Voice AI understands natural language — callers can say what they need in their own words. The AI asks clarifying questions when needed, handles multi-part requests in a single call, and routes only truly complex issues to humans.",
  },
];

export default function VoiceAIPage() {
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
                  <Badge variant="cyan" className="mb-4">24/7 COVERAGE</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Your Phone Line.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Always Answered.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI-powered voice agents that answer calls, handle inquiries, process transactions, and route calls 24/7 —
                    without hold times, without transferred calls, without human error. With 89% of calls resolved without
                    transfer and 78% lower costs than traditional call centers.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Hear Voice AI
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
                      <Phone className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Live Call</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-xs text-slate-500 mb-1">CALLER</p>
                        <p className="text-slate-900">Hi, I need to change my appointment. It was scheduled for tomorrow at 2pm.</p>
                      </div>
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <p className="text-xs text-blue-600 mb-1">VOICE AI</p>
                        <p className="text-slate-900">Of course, I can help with that. I see your appointment for tomorrow at 2pm. What day works better for you?</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-xs text-slate-500 mb-1">CALLER</p>
                        <p className="text-slate-900">Any afternoon the day after?</p>
                      </div>
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <p className="text-xs text-blue-600 mb-1">VOICE AI</p>
                        <p className="text-slate-900">I have Thursday at 3pm or 4:30pm available. Which works better?</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-xs text-slate-500 mb-1">CALLER</p>
                        <p className="text-slate-900">3pm works. Thanks!</p>
                      </div>
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <p className="text-xs text-blue-600 mb-1">VOICE AI</p>
                        <p className="text-slate-900">Perfect, I&apos;ve moved your appointment to Thursday at 3pm. You&apos;ll receive a text confirmation shortly. Anything else I can help with?</p>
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
                  From First Ring to Resolution
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Voice AI that handles the full call lifecycle — understanding, responding,
                  acting, and logging — without the caller ever knowing they&apos;re talking to an AI.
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
                  What Businesses See with Voice AI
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
                What Happens When Every Call Is Answered?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a voice AI demo and hear the difference — then calculate
                how many calls your business is losing to missed connections.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Hear Voice AI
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

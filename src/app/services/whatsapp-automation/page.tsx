import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, MessageCircle, ShoppingCart, Calendar, Bell, CheckCircle2, Globe } from "lucide-react";

const capabilities = [
  { title: "Conversational Commerce", description: "Product discovery, cart management, and checkout — all through WhatsApp messaging", icon: ShoppingCart },
  { title: "Appointment Booking", description: "AI-powered scheduling with calendar integration, reminders, and rescheduling flows", icon: Calendar },
  { title: "Order Notifications", description: "Shipping updates, delivery confirmations, and post-purchase support via WhatsApp", icon: Bell },
  { title: "Multi-Language Support", description: "Automatic language detection and response in 40+ languages with native quality", icon: Globe },
  { title: "Rich Media", description: "Send images, product catalogs, location pins, and interactive buttons — not just text", icon: MessageCircle },
  { title: "Human Handoff", description: "Seamless escalation to human agents with full conversation context preserved", icon: CheckCircle2 },
];

const results = [
  { metric: "89%", label: "Message open rate (vs 20% email)" },
  { metric: "4.7/5", label: "Customer satisfaction score" },
  { metric: "3.2×", label: "Conversion rate vs traditional channels" },
  { metric: "65%", label: "Reduction in customer service costs" },
];

const faqs = [
  {
    question: "What WhatsApp Business API features do you support?",
    answer: "We support the full WhatsApp Business API including reactive messaging, template messages for proactive outreach, rich media (images, videos, documents), interactive buttons, product catalogs, and the recently released flows for complex interactions like appointment booking and checkout. We manage the API compliance and Meta approval process.",
  },
  {
    question: "How do you handle conversation sessions and pricing?",
    answer: "WhatsApp charges per conversation initiated by a business. We optimize when conversations start to maximize value — using session timeouts intelligently and triggering conversations only when they drive value. For high-volume use cases, we implement notification-based approaches that are more cost-effective than session-based messaging.",
  },
  {
    question: "Can the AI handle transactions on WhatsApp?",
    answer: "Yes. We integrate with payment processors to handle in-chat payments via WhatsApp Pay, Apple Pay, Google Pay, and card payments. The AI can guide customers through the entire purchase journey — from product discovery to checkout — without leaving WhatsApp.",
  },
  {
    question: "How does WhatsApp automation compare to other channels?",
    answer: "WhatsApp has 89% message open rates versus 20% for email, and conversations feel personal and immediate. The cost per interaction is lower than voice support, and the conversion rates are higher than traditional digital marketing channels. For markets like Latin America, Southeast Asia, and Europe, WhatsApp is often the primary customer communication channel.",
  },
];

export default function WhatsAppAutomationPage() {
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
                  <Badge variant="cyan" className="mb-4">HIGH-VOLUME CHANNEL</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    WhatsApp.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Where Your Customers Already Are.
                    </span>
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI-powered WhatsApp automation — conversational commerce, appointment booking, order notifications,
                    and customer support — all through the channel your customers already use 89% of the time.
                    3.2× higher conversion than traditional channels with 65% lower service costs.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        See WhatsApp Demo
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
                      <MessageCircle className="w-8 h-8 text-[#25D366]" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">WhatsApp Inbox</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(37,211,102,0.1)] border border-[rgba(37,211,102,0.3)] rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Customer</p>
                        <p className="text-slate-900">Hi! Is the blue medium shirt in stock?</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl ml-8">
                        <p className="text-sm text-slate-600 mb-1">AI Assistant</p>
                        <p className="text-slate-900">Yes! Size M in blue is available. Would you like me to reserve one? You can pick up in store or get it shipped.</p>
                      </div>
                      <div className="p-4 bg-[rgba(37,211,102,0.1)] border border-[rgba(37,211,102,0.3)] rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Customer</p>
                        <p className="text-slate-900">Ship it please! What&apos;s the tracking?</p>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl ml-8">
                        <p className="text-sm text-slate-600 mb-1">AI Assistant</p>
                        <p className="text-slate-900">Perfect! Order confirmed. You&apos;ll receive tracking via email within 2 hours. 🚚</p>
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
                  Everything You Can Do on WhatsApp, Automated
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From sales to support to notifications, our WhatsApp AI handles the full
                  customer lifecycle on the channel with the highest engagement rates.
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
                  Why Brands Choose WhatsApp Automation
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
                Ready to Meet Customers on WhatsApp?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a WhatsApp automation demo and see how AI can handle your
                sales, support, and notifications on the world&apos;s most-used messaging app.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  See WhatsApp Demo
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

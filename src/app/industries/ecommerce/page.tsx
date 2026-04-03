import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, ShoppingCart, MessageSquare, Bell, Truck, RefreshCcw, Star, Package } from "lucide-react";

const workflows = [
  { name: "Abandoned Cart Recovery", description: "AI-powered multi-channel follow-up for abandoned carts — email, SMS, and WhatsApp with personalized recovery offers", icon: ShoppingCart },
  { name: "Post-Purchase Follow-Up", description: "Automated order confirmations, shipping updates, and delivery confirmations with proactive communication", icon: Package },
  { name: "Inventory Alerts", description: "Low stock notifications to your team and back-in-stock alerts to interested customers", icon: Bell },
  { name: "Customer Support", description: "AI-powered responses to order status, return policy, and product questions 24/7", icon: MessageSquare },
  { name: "Review Requests", description: "Automated post-delivery review requests timed for maximum response rates", icon: Star },
  { name: "Return Processing", description: "Automated return initiation, label generation, and refund processing with customer communication", icon: RefreshCcw },
];

const results = [
  { metric: "41%", label: "Abandoned cart recovery rate" },
  { metric: "3.2×", label: "More repeat purchases" },
  { metric: "28%", label: "Increase in review responses" },
  { metric: "55%", label: "Reduction in support tickets" },
];

const faqs = [
  {
    question: "Which eCommerce platforms do you integrate with?",
    answer: "We integrate natively with Shopify, WooCommerce, Magento, BigCommerce, and custom storefronts via API or webhook. Our integration connectors handle product catalogs, orders, customers, and inventory data in real-time.",
  },
  {
    question: "How do you personalize abandoned cart messages without feeling robotic?",
    answer: "Our AI generates personalized copy based on the specific products abandoned, the customer&apos;s purchase history, and behavioral signals. Each message variant is tested and optimized — our clients see 41% average recovery rates with messages that feel human-written.",
  },
  {
    question: "Can the AI handle seasonal peaks like Black Friday?",
    answer: "Yes. Our infrastructure auto-scales for high-volume periods. We&apos;ve handled flash sales with 10× normal traffic without degradation. AI agents can also proactively alert your team to unusual patterns during peak periods.",
  },
  {
    question: "What about international customers and multiple languages?",
    answer: "Multi-language support is built in. The AI can communicate in the customer&apos;s preferred language based on locale settings or order history. We support 40+ languages with native-quality responses.",
  },
];

export default function EcommercePage() {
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
                    Cart Abandoned.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Revenue Lost.
                    </span>
                    <br />
                    Not Anymore.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that recover abandoned carts, automate post-purchase communication, handle customer support,
                    and drive repeat purchases — keeping your customers engaged from checkout to delivery and beyond.
                    Brands using our automation recover 41% of abandoned carts and increase repeat purchases 3.2×.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Store Assessment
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
                      <ShoppingCart className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Commerce Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Carts Recovered Today</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">+38</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[72%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">41%</p>
                          <p className="text-xs text-slate-600">Recovery Rate</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">$2.4K</p>
                          <p className="text-xs text-slate-600">Revenue Recovered</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Top Campaign</p>
                        <p className="text-lg font-semibold text-slate-900">Spring Sale — 2hr email delay</p>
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
                  The Complete eCommerce Automation Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From cart abandonment to post-delivery follow-up, our AI agents handle every
                  customer touchpoint to maximize lifetime value and reduce churn.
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
                  Revenue Impact Within 60 Days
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
                How Much Revenue Are You Losing to Abandoned Carts?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free eCommerce automation assessment and see exactly how many abandoned
                carts you can recover with AI-powered follow-up.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Store Assessment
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

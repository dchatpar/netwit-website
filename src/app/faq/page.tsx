import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight } from "lucide-react";
import { FAQSchema } from "@/components/seo/FAQSchema";

export const metadata: Metadata = {
  title: "AI Automation FAQ | Common Questions About Agentic AI",
  description:
    "Answers to common questions about AI automation: What is agentic AI? How long does deployment take? What systems do you integrate with? Is my data secure? Learn more.",
  alternates: {
    canonical: "https://netwit.ca/faq",
  },
  openGraph: {
    title: "AI Automation FAQ | Netwit",
    description:
      "Answers to common questions about AI automation, agentic systems, and Netwit's services.",
    url: "https://netwit.ca/faq",
  },
};

const faqs = [
  {
    category: "General",
    items: [
      { q: "What is agentic AI automation?", a: "Agentic AI automation uses AI agents that can reason, decide, and act autonomously — unlike traditional automation that follows fixed rules. Agents can handle complex workflows, adapt to situations, and learn from outcomes." },
      { q: "How is Netwit different from other AI automation companies?", a: "We combine deep industry expertise with a managed services approach. We don't just build and leave — we operate and optimize your agents 24/7. Our 10+ years of business automation experience means we understand your challenges." },
      { q: "What industries do you serve?", a: "We serve 10+ industries including Real Estate, Healthcare, Legal & Immigration, Financial Services, eCommerce, Logistics, and more. Our agents are built with industry-specific playbooks." },
      { q: "How long does it take to deploy AI agents?", a: "Typical deployment is 4 weeks from kickoff to live agents. This includes discovery, architecture, build, and testing. More complex enterprise systems may take 6-8 weeks." },
    ],
  },
  {
    category: "Technical",
    items: [
      { q: "What systems do you integrate with?", a: "We integrate with CRMs (Salesforce, HubSpot, Pipedrive), email platforms, messaging apps (WhatsApp, SMS), calendar systems, and cloud platforms. Our agents work with your existing stack." },
      { q: "Is my data secure?", a: "Yes. We implement end-to-end encryption, role-based access controls, and comply with PIPEDA, GDPR, and HIPAA. We never use your data to train our models. SOC 2 certification in progress." },
      { q: "What happens if an agent makes a mistake?", a: "Agents include confidence thresholds — low-confidence decisions are escalated to humans. We also implement feedback loops so corrections improve future performance." },
      { q: "Do you offer APIs or webhooks?", a: "Yes. Our platform supports REST APIs and webhooks for custom integrations. Enterprise plans include custom API development." },
    ],
  },
  {
    category: "Pricing & Billing",
    items: [
      { q: "How much does AI automation cost?", a: "Pricing starts at $299/month for the Starter plan, $799/month for Growth, and custom pricing for Enterprise. We also help clients access government grants to offset costs." },
      { q: "Do you offer a free trial?", a: "Yes, we offer a 14-day free trial on Starter and Growth plans. No credit card required." },
      { q: "Can I change plans?", a: "Yes, you can upgrade or downgrade anytime. Upgrades take effect immediately; downgrades take effect at next billing cycle." },
      { q: "What payment methods do you accept?", a: "We accept credit cards, bank transfers, and invoicing for Enterprise clients." },
    ],
  },
  {
    category: "Support",
    items: [
      { q: "What support is included?", a: "Starter includes email support. Growth includes priority support. Enterprise includes 24/7 phone support with a dedicated account manager." },
      { q: "Do you provide training?", a: "Yes, all plans include onboarding sessions. Enterprise plans include comprehensive training and documentation." },
      { q: "What's your SLA?", a: "We offer different SLA tiers. Critical issues are responded to within 1 hour, high priority within 4 hours, and medium priority within 24 hours." },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navbar />
      <main className="pt-20">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">FAQ</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Everything you need to know about Netwit&apos;s AI automation services.
              </p>
            </AnimatedSection>
          </div>
        </section>

        <section className="relative py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {faqs.map((category) => (
              <div key={category.category} className="mb-12">
                <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.items.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${category.category}-${index}`}
                      className="bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl px-6"
                    >
                      <AccordionTrigger className="text-left text-slate-900 hover:text-cyan-600 transition-colors py-5">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-slate-600 pb-5">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </section>

        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Still Have Questions?
              </h2>
              <p className="text-slate-600 mb-8">
                Our team is ready to answer any questions about AI automation for your business.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Contact Us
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

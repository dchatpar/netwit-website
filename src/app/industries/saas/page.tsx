import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, Monitor, TrendingUp, Heart, Zap, Users, CreditCard } from "lucide-react";

const workflows = [
  { name: "Onboarding Automation", description: "AI-guided customer onboarding with milestone tracking, in-app guidance, and health scoring", icon: Monitor },
  { name: "Feature Adoption", description: "Targeted campaigns to drive adoption of underused features based on user behavior patterns", icon: Zap },
  { name: "Churn Prevention", description: "Early warning detection for at-risk accounts with automated intervention sequences", icon: Heart },
  { name: "Upgrade Triggers", description: "AI identifies expansion opportunities and triggers personalized upgrade campaigns", icon: TrendingUp },
  { name: "Usage Analytics", description: "Automated product usage reports delivered to account managers and customer success teams", icon: Users },
  { name: "Billing Automation", description: "Automated invoice delivery, payment retry logic, and dunning sequences for failed payments", icon: CreditCard },
];

const results = [
  { metric: "45%", label: "Reduction in churn rate" },
  { metric: "2.8×", label: "Feature adoption improvement" },
  { metric: "38%", label: "Increase in expansion revenue" },
  { metric: "67%", label: "Reduction in CS team workload" },
];

const faqs = [
  {
    question: "Which SaaS tools do you integrate with?",
    answer: "We integrate with all major SaaS platforms via API, webhooks, or Zapier. This includes billing platforms (Stripe, Recurly, Chargebee), product analytics (Mixpanel, Amplitude, Pendo), CRM (Salesforce, HubSpot), and support tools (Zendesk, Intercom).",
  },
  {
    question: "How does churn prediction work?",
    answer: "The AI analyzes usage patterns — feature adoption, login frequency, support ticket volume, and engagement scores — to identify accounts showing declining health. Early warning signals trigger automated interventions before the customer decides to leave.",
  },
  {
    question: "Can the AI personalize messaging based on user behavior?",
    answer: "Absolutely. The AI segments users by behavior, plan tier, industry, and company size. Each segment receives tailored onboarding sequences, feature tips, and upgrade offers based on their specific usage patterns and demonstrated needs.",
  },
  {
    question: "How do you handle enterprise accounts with multiple users?",
    answer: "Our system tracks account-level health across all users within an organization. We aggregate engagement signals, identify champion changes, and flag when key stakeholders become disengaged. Account-level automation runs parallel to user-level personalization.",
  },
];

export default function SaaSPage() {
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
                    Users Sign Up.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Users Stay.
                    </span>
                    <br />
                    Users Expand.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that automate onboarding, drive feature adoption, prevent churn, and identify expansion opportunities —
                    so your customer success team focuses on high-touch relationships while AI handles the engagement that
                    keeps users active. SaaS companies using our automation see 45% lower churn and 2.8× better feature adoption.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book SaaS Assessment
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
                      <Monitor className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Growth Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Accounts</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">892</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[84%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">8</p>
                          <p className="text-xs text-slate-600">At-Risk Accounts</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">94%</p>
                          <p className="text-xs text-slate-600">Health Score</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Expansion Signal</p>
                        <p className="text-lg font-semibold text-slate-900">Acme Corp — Upgrade to Enterprise</p>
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
                  The Complete SaaS Customer Lifecycle Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From first login to expansion, our AI agents handle the engagement touchpoints
                  that drive activation, retention, and revenue growth.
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
                  Growth Metrics Within 90 Days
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
                What&apos;s Your Current Monthly Churn Rate?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free SaaS automation assessment and see exactly where AI can
                reduce churn, drive adoption, and increase expansion revenue.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book SaaS Assessment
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

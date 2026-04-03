import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, Zap, Users, Building, Phone, Clock } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "299",
    period: "/month",
    description: "Perfect for validating AI automation in your business",
    features: [
      "1-2 core automations",
      "500 runs/month",
      "Email support",
      "Basic dashboard",
      "5 integrations",
      "Standard SLA",
    ],
    notIncluded: [
      "Custom agent development",
      "Dedicated account manager",
      "Advanced analytics",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Growth",
    price: "799",
    period: "/month",
    description: "For businesses ready to scale with AI automation",
    features: [
      "Full service stack",
      "5,000 runs/month",
      "Priority support",
      "Advanced dashboard",
      "25 integrations",
      "Enhanced SLA",
      "Custom agent development",
      "Quarterly strategy review",
    ],
    notIncluded: [
      "Dedicated account manager",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations transforming with AI-native operations",
    features: [
      "Unlimited runs",
      "Dedicated account manager",
      "24/7 phone support",
      "Custom dashboard",
      "Unlimited integrations",
      "Enterprise SLA",
      "Custom agent development",
      "Monthly strategy reviews",
      "On-site training",
      "SOC 2 documentation",
    ],
    notIncluded: [],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "What counts as a 'run'?",
    answer: "A run is any completed automation cycle — from trigger to final action. For example, one lead being qualified, enriched, and added to your CRM counts as one run.",
  },
  {
    question: "Can I switch plans?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Upgrades take effect immediately; downgrades take effect at the next billing cycle.",
  },
  {
    question: "Do you offer annual discounts?",
    answer: "Yes, we offer 15% off when you pay annually. This brings the Starter plan to $255/month and Growth to $679/month.",
  },
  {
    question: "What's included in the free trial?",
    answer: "The 14-day free trial gives you full access to the Growth plan features. No credit card required to start.",
  },
  {
    question: "What support options are available?",
    answer: "Starter includes email support with 24-hour response time. Growth includes priority support with 4-hour response time. Enterprise includes 24/7 phone support with a dedicated account manager.",
  },
  {
    question: "How does Managed AI Ops work with these plans?",
    answer: "Managed AI Ops is included in Growth and Enterprise plans. Starter can add Managed AI Ops for an additional fee. This includes 24/7 monitoring, monthly optimization, and incident response.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Pricing</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Simple, Predictable Pricing
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Choose the plan that fits your business. All plans include our core agent platform,
                monitoring dashboard, and continuous optimization.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Plans */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <AnimatedSection key={plan.name} delay={index * 100}>
                  <div
                    className={`relative h-full p-8 rounded-3xl ${
                      plan.popular
                        ? "bg-gradient-to-b from-[rgba(0,87,255,0.2)] to-[rgba(0,212,255,0.1)] border-2 border-[#0057FF]"
                        : "bg-[rgba(255,255,255,0.035)] border border-white/[0.07]"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <Badge variant="blue">MOST POPULAR</Badge>
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                          {plan.price}
                        </span>
                        {plan.period && (
                          <span className="text-slate-600">{plan.period}</span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 mt-2">{plan.description}</p>
                    </div>

                    <Link href={plan.name === "Enterprise" ? "/contact" : "/contact"}>
                      <Button
                        className="w-full mb-8"
                        variant={plan.popular ? "primary" : "outline"}
                      >
                        {plan.cta}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>

                    <div className="space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                          <span className="text-sm text-slate-900">{feature}</span>
                        </div>
                      ))}
                      {plan.notIncluded.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 opacity-50">
                          <span className="w-4 h-4 rounded-full border border-slate-300 flex-shrink-0" />
                          <span className="text-sm text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ROI Calculator Teaser */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <SectionLabel className="mb-4">ROI Calculator</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  Calculate Your Potential Savings
                </h2>
                <p className="text-slate-600 mb-6">
                  See how much time and money AI automation can save your business.
                  Our ROI calculator shows realistic projections based on your team size,
                  current processes, and industry.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    <span className="text-slate-900">Average client saves 40+ hours/week</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-teal-600" />
                    <span className="text-slate-900">340% average lead increase</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-purple-600" />
                    <span className="text-slate-900">Payback period under 3 months</span>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <div className="bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                  <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-6">
                    Estimate Your ROI
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-slate-600 mb-2">Team Size</label>
                      <select className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-900">
                        <option>1-10 employees</option>
                        <option>11-50 employees</option>
                        <option>51-200 employees</option>
                        <option>200+ employees</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-600 mb-2">Industry</label>
                      <select className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-900">
                        <option>Real Estate</option>
                        <option>Healthcare</option>
                        <option>Legal & Immigration</option>
                        <option>Financial Services</option>
                        <option>eCommerce</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-600 mb-2">Monthly Revenue</label>
                      <input
                        type="text"
                        placeholder="$100,000 - $500,000"
                        className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-900 placeholder-[#6B7A99]"
                      />
                    </div>
                    <Button className="w-full">
                      Calculate ROI
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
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
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl"
                  >
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Not Sure Which Plan Is Right?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Talk to our team. We&apos;ll help you find the perfect plan for your business needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg">
                    <Phone className="mr-2 w-5 h-5" />
                    Book a Call
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

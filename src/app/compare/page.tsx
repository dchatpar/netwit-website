import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Check, X, Minus, Zap, Brain, Users, Shield, BarChart3 } from "lucide-react";

const categories = [
  {
    title: "AI Capabilities",
    icon: <Brain className="w-5 h-5" />,
    features: [
      { name: "Multi-agent orchestration", netwit: true, agencies: true, inhouse: true },
      { name: "Custom LLM integration", netwit: true, agencies: "Limited", inhouse: true },
      { name: "Autonomous decision-making", netwit: true, agencies: false, inhouse: "Partial" },
      { name: "Real-time learning", netwit: true, agencies: false, inhouse: "Partial" },
    ],
  },
  {
    title: "Deployment",
    icon: <Zap className="w-5 h-5" />,
    features: [
      { name: "Time to value", netwit: "2-4 weeks", agencies: "2-6 months", inhouse: "6-12 months" },
      { name: "Setup complexity", netwit: "Low", agencies: "High", inhouse: "Very High" },
      { name: "Maintenance included", netwit: true, agencies: "Varies", inhouse: false },
      { name: "24/7 monitoring", netwit: true, agencies: false, inhouse: "Expensive" },
    ],
  },
  {
    title: "Team & Support",
    icon: <Users className="w-5 h-5" />,
    features: [
      { name: "Dedicated account manager", netwit: true, agencies: "Extra cost", inhouse: false },
      { name: "Priority support", netwit: true, agencies: "Varies", inhouse: false },
      { name: "Training & onboarding", netwit: true, agencies: true, inhouse: "DIY" },
      { name: "Ongoing optimization", netwit: true, agencies: "Extra cost", inhouse: false },
    ],
  },
  {
    title: "Security & Compliance",
    icon: <Shield className="w-5 h-5" />,
    features: [
      { name: "SOC 2 Type II", netwit: true, agencies: "Varies", inhouse: "Expensive" },
      { name: "PIPEDA compliant", netwit: true, agencies: "Varies", inhouse: "DIY" },
      { name: "HIPAA available", netwit: true, agencies: "Varies", inhouse: "Expensive" },
      { name: "Data encryption", netwit: true, agencies: "Varies", inhouse: true },
    ],
  },
  {
    title: "Analytics & ROI",
    icon: <BarChart3 className="w-5 h-5" />,
    features: [
      { name: "Real-time dashboard", netwit: true, agencies: "Basic", inhouse: "DIY" },
      { name: "ROI tracking", netwit: true, agencies: "Manual", inhouse: "DIY" },
      { name: "Performance reports", netwit: true, agencies: "Extra cost", inhouse: false },
      { name: "Custom metrics", netwit: true, agencies: "Expensive", inhouse: true },
    ],
  },
];

const netwitBenefits = [
  "Deploy in 2-4 weeks, not months",
  "No hidden costs or surprise fees",
  "Dedicated AI consultant included",
  "24/7 monitoring & optimization",
  "Continuous learning & improvement",
  "Single point of accountability",
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) {
    return (
      <div className="flex items-center justify-center">
        <Check className="w-5 h-5 text-teal-600" />
      </div>
    );
  }
  if (value === false) {
    return (
      <div className="flex items-center justify-center">
        <X className="w-5 h-5 text-slate-300" />
      </div>
    );
  }
  return <span className="text-sm text-slate-600">{value}</span>;
}

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Compare</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Netwit vs. The Alternatives
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                See how Netwit&apos;s AI automation platform compares to building in-house or working with traditional agencies.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="overflow-x-auto">
              <AnimatedSection>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-4 px-4 font-semibold text-slate-900 w-1/4">Feature</th>
                      <th className="py-4 px-4 text-center font-bold text-slate-900 w-1/4">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                            <span className="text-white text-xs font-bold">N</span>
                          </div>
                          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Netwit</span>
                        </div>
                      </th>
                      <th className="py-4 px-4 text-center font-semibold text-slate-600 w-1/4"> Agencies</th>
                      <th className="py-4 px-4 text-center font-semibold text-slate-600 w-1/4">In-House</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category, catIndex) => (
                      <>
                        <tr key={category.title} className="bg-slate-50">
                          <td colSpan={4} className="py-3 px-4 font-semibold text-slate-900">
                            <div className="flex items-center gap-2">
                              <span className="text-blue-600">{category.icon}</span>
                              {category.title}
                            </div>
                          </td>
                        </tr>
                        {category.features.map((feature, featIndex) => (
                          <tr key={feature.name} className={`border-b border-slate-100 ${featIndex % 2 === 0 ? 'bg-white' : ''}`}>
                            <td className="py-4 px-4 text-slate-700 pl-8">{feature.name}</td>
                            <td className="py-4 px-4 text-center">
                              <Cell value={feature.netwit} />
                            </td>
                            <td className="py-4 px-4 text-center">
                              <Cell value={feature.agencies} />
                            </td>
                            <td className="py-4 px-4 text-center">
                              <Cell value={feature.inhouse} />
                            </td>
                          </tr>
                        ))}
                      </>
                    ))}
                  </tbody>
                </table>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Netwit Benefits */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <div>
                  <SectionLabel className="mb-4">Why Netwit</SectionLabel>
                  <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                    The Smarter Choice
                  </h2>
                  <p className="text-lg text-slate-600 mb-8">
                    When you choose Netwit, you&apos;re not just getting AI technology — you&apos;re getting a partner focused on your success.
                  </p>
                  <div className="space-y-4">
                    {netwitBenefits.map((benefit) => (
                      <div key={benefit} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-teal-600" />
                        </div>
                        <span className="text-slate-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Link href="/contact">
                      <Button size="lg">
                        Schedule a Demo
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="bg-white border border-slate-200 rounded-3xl p-8">
                  <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 text-center">
                    Not Sure Yet?
                  </h3>
                  <div className="space-y-6">
                    <div className="p-6 bg-slate-50 rounded-xl">
                      <h4 className="font-semibold text-slate-900 mb-2">Consider Netwit if you want:</h4>
                      <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-600" />
                          Fast deployment (weeks, not months)
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-600" />
                          Predictable costs with no surprises
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-600" />
                          Expert guidance included
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-teal-600" />
                          Continuous optimization
                        </li>
                      </ul>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-xl">
                      <h4 className="font-semibold text-slate-900 mb-2">Consider building in-house if you have:</h4>
                      <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex items-center gap-2">
                          <Minus className="w-4 h-4 text-amber-500" />
                          A large ML engineering team already
                        </li>
                        <li className="flex items-center gap-2">
                          <Minus className="w-4 h-4 text-amber-500" />
                          12+ months to build and iterate
                        </li>
                        <li className="flex items-center gap-2">
                          <Minus className="w-4 h-4 text-amber-500" />
                          Budget for dedicated AI infrastructure
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Ready to See the Difference?
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  Schedule a free consultation and see how Netwit stacks up for your specific needs.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    Book Free Consultation
                    <ArrowRight className="ml-2 w-5 h-5" />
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

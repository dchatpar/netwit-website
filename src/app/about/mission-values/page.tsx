import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Target, Eye, Heart, Zap, Shield, Users, Lightbulb, Handshake } from "lucide-react";

const values = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Bias for Action",
    description: "Speed matters. We move fast, learn faster, and ship early. Perfect is the enemy of good enough to launch.",
    color: "blue",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Customer Obsession",
    description: "Our customers&apos; success is our success. We obsess over their outcomes, not just their satisfaction scores.",
    color: "teal",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Radical Transparency",
    description: "We share context freely — financials, strategy, failures, and wins. Information empowers better decisions.",
    color: "purple",
  },
  {
    icon: <Handshake className="w-6 h-6" />,
    title: "Own Your Impact",
    description: "Every team member owns their outcomes. No bureaucracy, no waiting for approval. Clear ownership drives accountability.",
    color: "amber",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Trust & Safety",
    description: "We build AI responsibly. Our agents are fair, transparent, and accountable. Trust is earned, not given.",
    color: "rose",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Continuous Learning",
    description: "AI evolves daily. We stay curious, invest in learning, and encourage every team member to grow.",
    color: "cyan",
  },
];

const principles = [
  {
    title: "Simplicity Over Complexity",
    description: "The best AI solutions are invisible. We strip away complexity to reveal elegant automation.",
  },
  {
    title: "Outcomes Over Outputs",
    description: "We don&apos;t count features shipped or hours logged. We measure results that matter to our customers.",
  },
  {
    title: "Long-Term Thinking",
    description: "We build for scale, sustainability, and lasting impact. Short-term gains never trump long-term vision.",
  },
  {
    title: "Diversity Drives Innovation",
    description: "Different perspectives create better solutions. We actively cultivate diverse teams and inclusive culture.",
  },
];

export default function MissionValuesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Mission & Values</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Why We Exist
              </h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                Netwit was founded on a simple belief: AI shouldn&apos;t be reserved for tech giants with nine-figure R&D budgets. Every business deserves autonomous agents that work 24/7, never call in sick, and constantly improve.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Mission */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-600/10 rounded-full" />
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-6">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                      Our Mission
                    </h2>
                    <p className="text-xl text-slate-700 font-medium mb-6">
                      Democratize AI automation for every business, regardless of size or technical resources.
                    </p>
                    <p className="text-lg text-slate-600">
                      We&apos;re building the infrastructure that lets businesses deploy sophisticated AI agents without needing a team of ML engineers. Our platform handles the complexity so our customers can focus on their customers.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-white">
                  <Eye className="w-12 h-12 mb-6 opacity-80" />
                  <h3 className="text-2xl font-bold font-[var(--font-syne)] mb-4">Our Vision</h3>
                  <p className="text-lg text-white/90 mb-6">
                    A world where every business — from a solo practitioner to a global enterprise — can harness the power of AI agents to scale operations, reduce costs, and deliver better outcomes.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-3xl font-bold mb-1">1M+</p>
                      <p className="text-sm text-white/70">AI Agents deployed by 2030</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-3xl font-bold mb-1">100K</p>
                      <p className="text-sm text-white/70">Businesses served by 2030</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Our Values</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  How We Operate
                </h2>
                <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
                  These aren&apos;t just words on a wall. They&apos;re the principles we use to make decisions every day.
                </p>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <AnimatedSection key={value.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 h-full hover:border-blue-300 hover:shadow-lg transition-all">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      value.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      value.color === 'teal' ? 'bg-teal-100 text-teal-600' :
                      value.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                      value.color === 'amber' ? 'bg-amber-100 text-amber-600' :
                      value.color === 'rose' ? 'bg-rose-100 text-rose-600' :
                      'bg-cyan-100 text-cyan-600'
                    }`}>
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Operating Principles</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  The Netwit Way
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {principles.map((principle, index) => (
                <AnimatedSection key={principle.title} delay={index * 100}>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-white">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                        {principle.title}
                      </h3>
                      <p className="text-slate-600">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="bg-gradient-to-r from-blue-600/5 to-cyan-500/5 border border-blue-200 rounded-3xl p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  Our Commitment to You
                </h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                  <div>
                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                      <Shield className="w-7 h-7 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Your Data is Safe</h3>
                    <p className="text-sm text-slate-600">
                      We never sell your data. All processing happens with your explicit consent and full transparency.
                    </p>
                  </div>
                  <div>
                    <div className="w-14 h-14 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-7 h-7 text-teal-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">Real Results</h3>
                    <p className="text-sm text-slate-600">
                      We focus on outcomes, not outputs. If our AI isn&apos;t delivering ROI, we&apos;ll tell you and fix it.
                    </p>
                  </div>
                  <div>
                    <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-7 h-7 text-purple-600" />
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">We&apos;re Partners</h3>
                    <p className="text-sm text-slate-600">
                      Your success team isn&apos;t just support — they&apos;re invested in your outcomes and growth.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Ready to Work with Us?
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  Join hundreds of businesses who trust Netwit to power their AI automation journey.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    Get Started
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

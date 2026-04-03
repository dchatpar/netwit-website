import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Target, Clock, TrendingUp, MessageSquare, Phone, Mail } from "lucide-react";

const painPoints = [
  { stat: "42", unit: "hours", label: "Average SDR response time", icon: Clock },
  { stat: "67%", unit: "", label: "Leads lost to slow follow-up", icon: Target },
  { stat: "80%", unit: "", label: "Of leads never get contacted", icon: TrendingUp },
  { stat: "2.4×", unit: "", label: "More deals with fast response", icon: MessageSquare },
];

const stack = [
  { name: "Data Sourcing", description: "Public databases, directories, social platforms" },
  { name: "ICP Matching", description: "Ideal customer profile scoring" },
  { name: "Enrichment", description: "Company and contact data append" },
  { name: "Personalization", description: "AI-generated personalized outreach" },
  { name: "Sequence Builder", description: "Multi-touch campaign creation" },
  { name: "Channel Orchestration", description: "Email, SMS, WhatsApp, Voice" },
  { name: "CRM Sync", description: "Automatic logging and updates" },
];

const channels = [
  { name: "Email", icon: Mail, color: "#0057FF" },
  { name: "SMS", icon: MessageSquare, color: "#00D4FF" },
  { name: "WhatsApp", icon: Phone, color: "#00FFD1" },
];

const results = [
  { metric: "340%", label: "Lead volume increase" },
  { metric: "67%", label: "Response time reduction" },
  { metric: "2.4×", label: "More deals closed" },
  { metric: "$45K", label: "Average cost savings/year" },
];

export default function AISalesDevelopmentPage() {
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
                    Your SDR Never Sleeps.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Never Misses a Follow-Up.
                    </span>
                    <br />
                    Never Asks for a Raise.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI SDR agents that prospect, qualify, sequence, and follow up 24/7 — delivering
                    ready-to-close leads to your team without the overhead of human SDRs.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book AI SDR Audit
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
                  <div className="relative p-8 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl">
                    <div className="flex items-center gap-3 mb-6">
                      <Target className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">AI SDR Dashboard</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Leads This Week</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">+127</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[75%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">5min</p>
                          <p className="text-xs text-slate-600">Avg Response Time</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">94%</p>
                          <p className="text-xs text-slate-600">Qualification Rate</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-2">Top Performing Channel</p>
                        <p className="text-lg font-semibold text-slate-900">Email — 34% reply rate</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Pain Points */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">The Problem</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Your Sales Team Is Losing to Speed
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Every hour a lead goes uncontacted, your chance of closing drops. Human SDRs can&apos;t keep up.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {painPoints.map((pain, index) => (
                <AnimatedSection key={pain.label} delay={index * 100}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center">
                    <div className="w-12 h-12 rounded-xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center mx-auto mb-4">
                      <pain.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex items-baseline justify-center gap-1 mb-2">
                      <span className="text-4xl font-bold text-blue-600 font-[var(--font-syne)]">
                        {pain.stat}
                      </span>
                      <span className="text-cyan-600">{pain.unit}</span>
                    </div>
                    <p className="text-sm text-slate-600">{pain.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* AI SDR Stack */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">The Solution</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  The AI SDR Stack
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  A complete lead generation and qualification system powered by AI agents.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stack.map((item, index) => (
                <AnimatedSection key={item.name} delay={index * 50}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[rgba(0,87,255,0.1)] flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-600 font-[var(--font-syne)]">
                          {index + 1}
                        </span>
                      </div>
                      <h3 className="font-semibold text-slate-900">{item.name}</h3>
                    </div>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Channels */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Multi-Channel</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Reach Prospects Everywhere
                </h2>
              </div>
            </AnimatedSection>

            <div className="flex justify-center gap-6">
              {channels.map((channel) => (
                <AnimatedSection key={channel.name}>
                  <div
                    className="flex items-center gap-4 px-8 py-6 rounded-2xl"
                    style={{ backgroundColor: `${channel.color}15`, borderColor: `${channel.color}40` }}
                  >
                    <channel.icon className="w-8 h-8" style={{ color: channel.color }} />
                    <span className="text-xl font-semibold text-slate-900">{channel.name}</span>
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
                  Real ROI for Sales Teams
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

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Let Us Show You How Many Leads You&apos;re Leaving on the Table
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free AI SDR audit and see exactly how many leads your business could be capturing.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book AI SDR Audit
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

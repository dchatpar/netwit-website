import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, FileText, Clock, DollarSign, Users } from "lucide-react";

const grants = [
  {
    name: "CDAP",
    fullName: "Canada Digital Adoption Program",
    amount: "Up to $50,000",
    description: "Fund your digital adoption journey with grants to offset the cost of implementing AI automation.",
    eligibility: "Canadian SMEs with 1-499 employees",
    icon: "🇨🇦",
    color: "blue",
  },
  {
    name: "IRAP",
    fullName: "NRC Industrial Research Assistance Program",
    amount: "Up to $50,000",
    description: "Technical and financial support for small and medium-sized businesses conducting R&D.",
    eligibility: "Canadian SMEs with R&D focus",
    icon: "🔬",
    color: "cyan",
  },
  {
    name: "BC Employer Training Grant",
    fullName: "BC Employer Training Grant",
    amount: "Up to $10,000",
    description: "Government funding to help BC businesses retrain employees for new technologies.",
    eligibility: "BC-based employers",
    icon: "🏔️",
    color: "teal",
  },
  {
    name: "SR&ED",
    fullName: "Scientific Research & Experimental Development",
    amount: "Up to 35% credit",
    description: "Tax credit program for businesses conducting R&D in Canada.",
    eligibility: "Canadian businesses with R&D activities",
    icon: "📊",
    color: "purple",
  },
];

const steps = [
  { step: 1, title: "Eligibility Check", description: "We assess your business against grant criteria" },
  { step: 2, title: "Application Guidance", description: "We help prepare your application documents" },
  { step: 3, title: "Project Scoping", description: "We ensure your automation project fits grant requirements" },
  { step: 4, title: "Reporting Support", description: "We help with required reporting and documentation" },
];

export default function GrantsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">GOVERNMENT FUNDING</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Access Government Grants for
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  AI Automation
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Canadian businesses may qualify for government funding to offset the cost of AI automation.
                We help you navigate the application process.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Check Your Eligibility
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* Grants */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Available Grants</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Funding Opportunities
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Multiple government programs can help fund your AI automation journey.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 gap-6">
              {grants.map((grant, index) => (
                <AnimatedSection key={grant.name} delay={index * 100}>
                  <div className="p-8 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="text-4xl">{grant.icon}</div>
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant={grant.color as "cyan" | "teal" | "purple" | "blue"}>
                            {grant.name}
                          </Badge>
                        </div>
                        <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900">
                          {grant.fullName}
                        </h3>
                      </div>
                    </div>
                    <div className="mb-6">
                      <p className="text-3xl font-bold text-teal-600 font-[var(--font-syne)]">
                        {grant.amount}
                      </p>
                    </div>
                    <p className="text-slate-600 mb-4">{grant.description}</p>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-teal-600" />
                      <span>{grant.eligibility}</span>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* How Netwit Helps */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <SectionLabel className="mb-4">How We Help</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  We Navigate the Paperwork
                </h2>
                <p className="text-slate-600 mb-6">
                  Government grant applications can be complex. We&apos;ve helped dozens of clients
                  successfully apply for and receive funding. We guide you through every step.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Identify the best grants for your project</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Prepare application documents</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Ensure compliance with grant requirements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Handle reporting and documentation</span>
                  </li>
                </ul>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <div className="grid grid-cols-2 gap-4">
                  {steps.map((step, index) => (
                    <div
                      key={step.step}
                      className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl"
                    >
                      <div className="w-10 h-10 rounded-full bg-[rgba(0,87,255,0.1)] flex items-center justify-center mb-4">
                        <span className="font-bold text-blue-600 font-[var(--font-syne)]">{step.step}</span>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">{step.title}</h3>
                      <p className="text-sm text-slate-600">{step.description}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <AnimatedSection>
                <p className="text-4xl font-bold text-blue-600 font-[var(--font-syne)]">$2M+</p>
                <p className="text-sm text-slate-600">Grants secured for clients</p>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <p className="text-4xl font-bold text-cyan-600 font-[var(--font-syne)]">50+</p>
                <p className="text-sm text-slate-600">Successful applications</p>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <p className="text-4xl font-bold text-teal-600 font-[var(--font-syne)]">95%</p>
                <p className="text-sm text-slate-600">Approval rate</p>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <p className="text-4xl font-bold text-purple-600 font-[var(--font-syne)]">2min</p>
                <p className="text-sm text-slate-600">Eligibility check</p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Find Out If You Qualify in 2 Minutes
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Answer a few quick questions and we&apos;ll tell you which grants you may be eligible for.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Start Eligibility Check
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

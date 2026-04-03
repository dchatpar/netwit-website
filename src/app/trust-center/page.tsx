import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Shield, Lock, Eye, FileCheck, Server, Users, CheckCircle2, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: <Eye className="w-8 h-8 text-blue-600" />,
    title: "Transparency",
    description: "Every agent decision is logged, explainable, and reportable. You'll always know what your agents are doing and why.",
  },
  {
    icon: <Shield className="w-8 h-8 text-cyan-600" />,
    title: "Governance",
    description: "Clear policies, procedures, and oversight for AI operations. We maintain human accountability at every level.",
  },
  {
    icon: <Lock className="w-8 h-8 text-teal-600" />,
    title: "Compliance",
    description: "Full compliance with PIPEDA, GDPR, HIPAA, and SOC 2 standards. Regular audits and certifications.",
  },
  {
    icon: <Users className="w-8 h-8 text-purple-600" />,
    title: "Workforce",
    description: "Responsible AI practices that augment human workers, not replace them. Your team remains in control.",
  },
];

const certifications = [
  { name: "PIPEDA Compliant", description: "Canadian privacy law compliance", icon: "🇨🇦" },
  { name: "GDPR Ready", description: "European data protection compliance", icon: "🇪🇺" },
  { name: "HIPAA Compliant", description: "Healthcare data protection", icon: "🏥" },
  { name: "SOC 2 Type II", description: "Security controls certification", icon: "🔒" },
  { name: "ISO 27001", description: "Information security management", icon: "📋" },
];

const securityFeatures = [
  { name: "End-to-end encryption", description: "All data encrypted in transit and at rest" },
  { name: "Role-based access", description: "Granular permissions for every user and agent" },
  { name: "Audit logging", description: "Complete activity logs for compliance and debugging" },
  { name: "Data residency", description: "Choose where your data is stored (CA, US, EU)" },
  { name: "Backup & recovery", description: "99.99% uptime SLA with geographic redundancy" },
  { name: "Penetration testing", description: "Regular third-party security assessments" },
];

const responsibleAI = [
  { title: "Fairness", description: "Agents are tested for bias and discrimination across protected classes" },
  { title: "Transparency", description: "Every automated decision can be explained and audited" },
  { title: "Accountability", description: "Clear human ownership of agent actions and outcomes" },
  { title: "Privacy", description: "Data minimization and no use of customer data for training" },
];

export default function TrustCenterPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="teal" className="mb-6">TRUST CENTER</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Your Data Security Is
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                  Our Top Priority
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                We believe trust is earned through transparency, security, and accountability.
                Here&apos;s how we protect your data and ensure responsible AI deployment.
              </p>
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(0,255,209,0.1)] border border-[rgba(0,255,209,0.3)] rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span className="text-teal-600">No training on customer data</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600">SOC 2 Certified</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Trust Pillars */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Our Commitment</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Four Pillars of Trust
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar, index) => (
                <AnimatedSection key={pillar.title} delay={index * 100}>
                  <div className="p-8 h-full bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl text-center hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="w-16 h-16 rounded-2xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center mx-auto mb-6">
                      {pillar.icon}
                    </div>
                    <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Data Privacy */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <SectionLabel className="mb-4">Data Privacy</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  Your Data Is Never
                  <br />
                  <span className="text-teal-600">Trained On</span>
                </h2>
                <p className="text-slate-600 mb-6">
                  Unlike many AI providers, we never use your data to train our models.
                  Your business information, customer data, and agent behaviors remain
                  completely private and are never shared with third parties.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Your data stays in your tenant namespace</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">No cross-tenant model training</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">Data deleted within 30 days on request</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-900">GDPR right-to-erasure fully supported</span>
                  </div>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#00FFD1]/10 to-blue-600/10 rounded-3xl blur-xl" />
                  <div className="relative p-8 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-[rgba(0,255,209,0.05)] border border-[rgba(0,255,209,0.2)] rounded-xl">
                        <div className="flex items-center gap-3">
                          <Server className="w-5 h-5 text-teal-600" />
                          <span className="text-slate-900">Data Residency Options</span>
                        </div>
                        <Badge variant="teal">Available</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-slate-900 font-[var(--font-syne)]">🇨🇦</p>
                          <p className="text-xs text-slate-600">Canada</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-slate-900 font-[var(--font-syne)]">🇺🇸</p>
                          <p className="text-xs text-slate-600">United States</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-slate-900 font-[var(--font-syne)]">🇪🇺</p>
                          <p className="text-xs text-slate-600">Europe</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 text-center">
                        Choose where your data is stored and processed
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Certifications</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Compliance You Can Trust
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
              {certifications.map((cert, index) => (
                <AnimatedSection key={cert.name} delay={index * 50}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="text-4xl mb-3">{cert.icon}</div>
                    <h3 className="font-semibold text-slate-900 mb-1">{cert.name}</h3>
                    <p className="text-xs text-slate-600">{cert.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Security Features */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Security</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Enterprise-Grade Security
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {securityFeatures.map((feature, index) => (
                <AnimatedSection key={feature.name} delay={index * 50}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center flex-shrink-0">
                        <Lock className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">{feature.name}</h3>
                        <p className="text-sm text-slate-600">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Responsible AI */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Responsible AI</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  AI Done Right
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {responsibleAI.map((item, index) => (
                <AnimatedSection key={item.title} delay={index * 100}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl">
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Downloads */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Resources</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Security Documentation
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <AnimatedSection delay={0}>
                <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center hover:border-[rgba(0,87,255,0.4)] transition-colors cursor-pointer">
                  <FileCheck className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-slate-900 mb-2">SOC 2 Summary</h3>
                  <p className="text-sm text-slate-600">PDF</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center hover:border-[rgba(0,87,255,0.4)] transition-colors cursor-pointer">
                  <FileCheck className="w-8 h-8 text-cyan-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-slate-900 mb-2">Security Whitepaper</h3>
                  <p className="text-sm text-slate-600">PDF</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center hover:border-[rgba(0,87,255,0.4)] transition-colors cursor-pointer">
                  <FileCheck className="w-8 h-8 text-teal-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-slate-900 mb-2">Privacy Policy</h3>
                  <p className="text-sm text-slate-600">PDF</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Have Questions About Security?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our security team is here to help. Contact us for detailed documentation,
                compliance questions, or to schedule a security review.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Contact Security Team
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

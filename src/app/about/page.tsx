import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { ArrowRight, MapPin, Globe, Award, Users, Zap, Shield, Target } from "lucide-react";

const values = [
  {
    icon: <Zap className="w-8 h-8 text-blue-600" />,
    title: "Innovation",
    description:
      "We don't just adopt AI — we push its boundaries. Every solution is designed to be future-proof, leveraging the latest in agentic AI to solve today's challenges.",
  },
  {
    icon: <Target className="w-8 h-8 text-cyan-600" />,
    title: "Precision",
    description:
      "Accuracy matters. Our agents are built with rigorous error handling, validation layers, and human-in-loop checkpoints where it matters most.",
  },
  {
    icon: <Shield className="w-8 h-8 text-teal-600" />,
    title: "Transparency",
    description:
      "No black boxes. Every decision your agents make is logged, explainable, and reportable. You'll always know what's happening in your business.",
  },
  {
    icon: <Award className="w-8 h-8 text-purple-600" />,
    title: "Results Obsession",
    description:
      "We measure success by your success. ROI, time saved, leads generated, efficiency gained — our agents are designed to deliver measurable outcomes.",
  },
];

const team = [
  {
    name: "Dhiraj",
    role: "Founder & CEO",
    location: "Vancouver, BC",
    initials: "DK",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    name: "Sarah Chen",
    role: "Head of AI Architecture",
    location: "Vancouver, BC",
    initials: "SC",
    gradient: "from-[#00D4FF] to-teal-500",
  },
  {
    name: "Raj Patel",
    role: "VP of Operations",
    location: "Toronto, ON",
    initials: "RP",
    gradient: "from-[#00FFD1] to-purple-600",
  },
  {
    name: "Michael Torres",
    role: "Head of Client Success",
    location: "Dubai, UAE",
    initials: "MT",
    gradient: "from-[#7B2FFF] to-blue-600",
  },
  {
    name: "Priya Sharma",
    role: "Lead Engineer",
    location: "Mumbai, India",
    initials: "PS",
    gradient: "from-blue-600 to-purple-600",
  },
  {
    name: "James Wilson",
    role: "Head of Sales",
    location: "Vancouver, BC",
    initials: "JW",
    gradient: "from-[#00D4FF] to-blue-600",
  },
];

const offices = [
  {
    city: "Vancouver",
    country: "Canada",
    type: "Headquarters",
    address: "2628 Granville St, Vancouver, BC V6H 3H3",
    phone: "+1 604 722-9996",
  },
  {
    city: "Dubai",
    country: "UAE",
    type: "MENA Office",
    address: "Dubai Internet City, Dubai, UAE",
    phone: "+971 4 123 4567",
  },
  {
    city: "Mumbai",
    country: "India",
    type: "APAC Office",
    address: "Andheri East, Mumbai 400069",
    phone: "+91 22 1234 5678",
  },
];

const certifications = [
  { name: "Google Partner", logo: "🅖" },
  { name: "Meta Business Partner", logo: "🅜" },
  { name: "Trustpilot", logo: "⭐" },
  { name: "ThreeBestRated", logo: "🏆" },
  { name: "PIPEDA Compliant", logo: "🔒" },
];

export default function AboutPage() {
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
              <Badge variant="cyan" className="mb-6">About Netwit</Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                From Digital Marketing Pioneers to
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                  AI Automation Leaders.
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                We&apos;ve spent 10+ years helping businesses generate leads and automate processes.
                Now, we&apos;re bringing that expertise to the next frontier: agentic AI that doesn&apos;t
                just automate tasks — it runs entire operations autonomously.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats */}
        <section className="relative py-16 bg-slate-50 border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
              <StatsCounter value={10} suffix="+" label="Years Experience" />
              <StatsCounter value={1000} suffix="+" label="Businesses" />
              <StatsCounter value={3} label="Global Offices" />
              <StatsCounter value={50} suffix="M+" label="Actions Automated" />
              <StatsCounter value={95} suffix="%" label="Client Retention" />
            </div>
          </div>
        </section>

        {/* Origin Story */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <SectionLabel className="mb-4">Our Story</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                  10 Years of Evolution
                </h2>
                <div className="space-y-4 text-slate-600">
                  <p>
                    Netwit started as a digital marketing and lead generation company in Vancouver.
                    For a decade, we&apos;ve helped businesses across Canada, the Middle East, and India
                    generate leads, optimize campaigns, and scale their marketing operations.
                  </p>
                  <p>
                    As AI emerged, we saw an opportunity that went beyond simple automation. We
                    recognized that the next evolution wasn&apos;t about using AI to do tasks faster — it
                    was about deploying AI agents that could think, decide, and act autonomously.
                  </p>
                  <p>
                    Today, we&apos;ve repositioned Netwit as an Agentic AI Automation company. Our team
                    has deep expertise in both business operations and AI systems. We don&apos;t just
                    understand technology — we understand business outcomes.
                  </p>
                  <p className="text-slate-900 font-medium">
                    Our mission: Give every business access to an AI workforce that was once only
                    available to Fortune 500 companies.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
                    <div className="text-center">
                      <Globe className="w-24 h-24 text-blue-600 mx-auto mb-4" />
                      <p className="text-slate-900 font-semibold font-[var(--font-syne)]">
                        Vancouver · Dubai · Mumbai
                      </p>
                      <p className="text-sm text-slate-600">Serving clients globally since 2016</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <AnimatedSection>
                <div className="p-8 bg-white border border-slate-200 rounded-3xl">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                    Our Mission
                  </h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    To give every business — regardless of size or industry — access to an AI
                    workforce that was once only available to Fortune 500 companies. We believe
                    intelligent automation shouldn&apos;t be a luxury; it should be the competitive
                    standard for businesses that want to thrive.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={100}>
                <div className="p-8 bg-white border border-slate-200 rounded-3xl">
                  <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center mb-6">
                    <Globe className="w-6 h-6 text-cyan-600" />
                  </div>
                  <h3 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                    Our Vision
                  </h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    A world where intelligent agents handle the repetitive — so humans focus on what
                    only humans can do: create, connect, and innovate. We envision a future where
                    every business runs more efficiently than today, powered by AI that augments
                    human potential rather than replacing it.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Our Values</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  What We Stand For
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <AnimatedSection key={value.title} delay={index * 100}>
                  <div className="p-6 h-full bg-white border border-slate-200 rounded-3xl hover:shadow-md hover:border-blue-200 transition-colors">
                    <div className="mb-4">{value.icon}</div>
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Global Presence */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Global Presence</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Built for Global Reach
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <AnimatedSection key={office.city} delay={index * 100}>
                  <div className="p-6 bg-white border border-slate-200 rounded-3xl">
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-cyan-600" />
                      <Badge variant="cyan">{office.type}</Badge>
                    </div>
                    <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-1">
                      {office.city}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">{office.country}</p>
                    <p className="text-sm text-slate-600 mb-2">{office.address}</p>
                    <p className="text-sm text-cyan-600">{office.phone}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Our Team</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Meet the People Behind the Agents
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <AnimatedSection key={member.name} delay={index * 100}>
                  <div className="p-6 bg-white border border-slate-200 rounded-3xl text-center hover:shadow-md hover:border-blue-200 transition-colors">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold`}
                    >
                      {member.initials}
                    </div>
                    <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-2">{member.role}</p>
                    <p className="text-xs text-cyan-600 font-[var(--font-jetbrains)] flex items-center justify-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {member.location}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Trust & Recognition</SectionLabel>
                <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900">
                  Trusted by Businesses Worldwide
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <div className="flex flex-wrap items-center justify-center gap-6">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="px-6 py-3 bg-slate-100 border border-slate-200 rounded-xl flex items-center gap-2"
                  >
                    <span className="text-xl">{cert.logo}</span>
                    <span className="text-sm text-slate-600">{cert.name}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Ready to Partner with Netwit?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Join 1,000+ businesses that have transformed their operations with our AI agents.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg">
                    Book Your Free Audit
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="outline" size="lg">
                    View Case Studies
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

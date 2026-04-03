import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Globe, Users, Calendar, Award, Building2, Target, Eye, Heart, Zap } from "lucide-react";

const stats = [
  { value: "2015", label: "Founded" },
  { value: "500+", label: "Clients Served" },
  { value: "10+", label: "Countries" },
  { value: "95%", label: "Client Retention" },
];

const leadership = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-Founder",
    bio: "Former Google AI researcher with 15 years in enterprise automation. Built and sold two AI startups before Netwit.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
  {
    name: "Marcus Webb",
    role: "CTO & Co-Founder",
    bio: "Ex-Amazon ML engineer. Architected systems processing 1B+ events/day. Stanford CS, MBA from UBC.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    name: "Priya Sharma",
    role: "VP of Operations",
    bio: "Previously led transformation at Deloitte. Expert in scaling operations and process excellence.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "David Kim",
    role: "VP of Sales",
    bio: "Built sales teams at three SaaS unicorns. Expert in enterprise sales and channel partnerships.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

const timeline = [
  { year: "2015", event: "Founded in Vancouver with a mission to make AI accessible to businesses" },
  { year: "2017", event: "Launched first multi-agent automation platform, serving 50 clients" },
  { year: "2019", event: "Expanded to Dubai and Mumbai offices, 200+ clients across 5 countries" },
  { year: "2021", event: "Reached 500 clients and launched enterprise tier with SOC 2 compliance" },
  { year: "2023", event: "Introduced generative AI capabilities and custom LLM integration" },
  { year: "2025", event: "Launched next-gen agent platform with autonomous decision-making" },
];

export default function CompanyOverviewPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="blue" className="mb-4">Company</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Building the Future of
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Intelligent Automation
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                Netwit is an AI-first company that designs, deploys, and manages autonomous agent systems for businesses ready to scale without limits.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg">
                    Talk to Our Team
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg">
                    Learn About Our Mission
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <AnimatedSection key={stat.label} delay={index * 100}>
                  <div className="text-center">
                    <p className="text-4xl md:text-5xl font-bold font-[var(--font-syne)] bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </p>
                    <p className="text-slate-600">{stat.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <div>
                  <SectionLabel className="mb-4">Our Mission</SectionLabel>
                  <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                    Democratize AI for Every Business
                  </h2>
                  <p className="text-lg text-slate-600 mb-6">
                    We believe AI shouldn&apos;t be reserved for tech giants with nine-figure R&D budgets. Every business deserves autonomous agents that work 24/7, never call in sick, and constantly improve.
                  </p>
                  <p className="text-slate-600 mb-8">
                    Our mission is to make AI automation accessible, affordable, and actionable for businesses of all sizes — from local clinics and law firms to enterprise organizations with global operations.
                  </p>
                  <div className="flex items-center gap-4">
                    <Target className="w-8 h-8 text-blue-600" />
                    <div>
                      <p className="font-semibold text-slate-900">1 Million Agents</p>
                      <p className="text-sm text-slate-600">Deployed by 2030</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <Globe className="w-10 h-10 mb-3 opacity-80" />
                    <p className="text-2xl font-bold mb-1">Global Reach</p>
                    <p className="text-sm text-white/80">Serving clients across 10+ countries</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <Users className="w-10 h-10 mb-3 opacity-80" />
                    <p className="text-2xl font-bold mb-1">Expert Team</p>
                    <p className="text-sm text-white/80">50+ AI engineers and consultants</p>
                  </div>
                  <div className="bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <Calendar className="w-10 h-10 mb-3 opacity-80" />
                    <p className="text-2xl font-bold mb-1">10+ Years</p>
                    <p className="text-sm text-white/80">Pioneering AI automation</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <Award className="w-10 h-10 mb-3 opacity-80" />
                    <p className="text-2xl font-bold mb-1">Award Winning</p>
                    <p className="text-sm text-white/80">Recognized industry leader</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Our Journey</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  A Decade of Innovation
                </h2>
              </div>
            </AnimatedSection>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.year} delay={index * 100}>
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-24 text-right">
                      <span className="text-lg font-bold font-[var(--font-syne)] text-blue-600">{item.year}</span>
                    </div>
                    <div className="relative flex-grow pb-8">
                      {index < timeline.length - 1 && (
                        <div className="absolute left-[11px] top-6 bottom-0 w-px bg-slate-200" />
                      )}
                      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      <p className="pl-10 text-slate-700">{item.event}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Leadership</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Meet Our Team
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((person, index) => (
                <AnimatedSection key={person.name} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${person.image})` }}
                    />
                    <div className="p-6">
                      <h3 className="font-bold font-[var(--font-syne)] text-slate-900 mb-1">
                        {person.name}
                      </h3>
                      <p className="text-sm text-blue-600 mb-3">{person.role}</p>
                      <p className="text-sm text-slate-600">{person.bio}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Want to Learn More About Netwit?
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  Get in touch with our team to discuss how we can help transform your business operations.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    Contact Us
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

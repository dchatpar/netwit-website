import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MapPin, Clock, Briefcase, Users, Heart, Zap, Globe, Coffee, Mail } from "lucide-react";

const benefits = [
  { icon: <Zap className="w-5 h-5" />, title: "AI-First Culture", description: "Work with cutting-edge AI technologies every day" },
  { icon: <Globe className="w-5 h-5" />, title: "Remote-First", description: "Work from anywhere in the world" },
  { icon: <Coffee className="w-5 h-5" />, title: "Flexible Hours", description: "Async-first with core overlap hours" },
  { icon: <Heart className="w-5 h-5" />, title: "Health Benefits", description: "Comprehensive health & dental coverage" },
  { icon: <Users className="w-5 h-5" />, title: "Learning Budget", description: "$2,000/year for courses and conferences" },
  { icon: <Briefcase className="w-5 h-5" />, title: "Competitive Pay", description: "Market-leading salaries with equity" },
];

const openings = [
  {
    title: "Senior AI Engineer",
    department: "Engineering",
    location: "Vancouver, BC / Remote",
    type: "Full-time",
    description: "Design and build multi-agent systems that power our automation platform.",
    tags: ["Python", "LangChain", "AWS", "PostgreSQL"],
  },
  {
    title: "Automation Consultant",
    department: "Services",
    location: "Vancouver, BC / Remote",
    type: "Full-time",
    description: "Lead discovery workshops and design automation workflows for enterprise clients.",
    tags: ["Process Mining", "Workflow Design", "Client Relations"],
  },
  {
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Vancouver, BC / Remote",
    type: "Full-time",
    description: "Drive lead generation through content, paid channels, and AI-powered campaigns.",
    tags: ["SEO", "Paid Ads", "Marketing Automation", "Analytics"],
  },
  {
    title: "Customer Success Manager",
    department: "Customer Success",
    location: "Vancouver, BC / Remote",
    type: "Full-time",
    description: "Ensure clients achieve ROI and expand their automation footprint.",
    tags: ["Account Management", "Onboarding", "Analytics"],
  },
  {
    title: "Technical Writer",
    department: "Content",
    location: "Remote",
    type: "Contract",
    description: "Create documentation, tutorials, and case studies for our automation platform.",
    tags: ["Technical Writing", "AI/ML Knowledge", "Documentation"],
  },
];

const values = [
  { title: "Own Your Impact", description: "Every team member has direct ownership of outcomes. No bureaucracy, no waiting for approval." },
  { title: "Radical Transparency", description: "Share context freely. Our financials, strategy, and failures are visible to everyone." },
  { title: "Async by Default", description: "Documentation over meetings. Write things down instead of scheduling a call." },
  { title: "Ship and Learn", description: "Move fast and iterate. Perfect is the enemy of good enough to ship." },
];

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Careers</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Build the Future of
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  AI Automation
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Join our team of builders, dreamers, and doers shaping how businesses operate with AI agents. We&apos;re remote-first, async-friendly, and obsessed with results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#openings">
                  <Button size="lg">
                    View Open Positions
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <Link href="/about">
                  <Button variant="outline" size="lg">
                    Learn About Us
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Values */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Our Values</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  How We Work
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <AnimatedSection key={value.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 h-full">
                    <h3 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-2">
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

        {/* Benefits */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Benefits</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Why Join Netwit
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <AnimatedSection key={benefit.title} delay={index * 100}>
                  <div className="flex items-start gap-4 p-6 bg-white border border-slate-200 rounded-2xl h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <div className="text-blue-600">{benefit.icon}</div>
                    </div>
                    <div>
                      <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Openings */}
        <section id="openings" className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Open Positions</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Come Build With Us
                </h2>
                <p className="text-lg text-slate-600 mt-4 max-w-2xl mx-auto">
                  Don&apos;t see a perfect fit? We&apos;re always looking for exceptional people.
                </p>
              </div>
            </AnimatedSection>
            <div className="space-y-4 max-w-3xl mx-auto">
              {openings.map((job, index) => (
                <AnimatedSection key={job.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="blue" className="text-xs">{job.department}</Badge>
                          <Badge variant="outline" className="text-xs">{job.type}</Badge>
                        </div>
                        <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-1">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {job.type}
                          </span>
                        </div>
                        <p className="text-slate-600 mb-4">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <a href={`mailto:careers@netwit.ca?subject=Application for ${job.title}`}>
                          <Button>
                            Apply
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            {/* Open Application */}
            <AnimatedSection delay={300}>
              <div className="mt-8 text-center max-w-3xl mx-auto">
                <div className="p-8 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 border border-blue-200 rounded-2xl">
                  <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                    Don&apos;t See the Perfect Role?
                  </h3>
                  <p className="text-slate-600 mb-4">
                    We hire for exceptional people, not just open positions. Send us your background and tell us how you&apos;d contribute to Netwit.
                  </p>
                  <a href="mailto:careers@netwit.ca">
                    <Button variant="outline">
                      <Mail className="mr-2 w-4 h-4" />
                      Send Open Application
                    </Button>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Perks Gallery */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Life at Netwit</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  The Day-to-Day
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-6">
              <AnimatedSection delay={100}>
                <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 text-white aspect-square flex flex-col justify-end">
                  <p className="text-4xl font-bold font-[var(--font-syne)] mb-2">Remote</p>
                  <p className="text-white/80">Work from home, a cafe, or a beach in Bali</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-8 text-white aspect-square flex flex-col justify-end">
                  <p className="text-4xl font-bold font-[var(--font-syne)] mb-2">Async</p>
                  <p className="text-white/80">Write first, meet second. Your schedule, your flow.</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={300}>
                <div className="bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl p-8 text-white aspect-square flex flex-col justify-end">
                  <p className="text-4xl font-bold font-[var(--font-syne)] mb-2">Learning</p>
                  <p className="text-white/80">$2K annual budget for courses and conferences</p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

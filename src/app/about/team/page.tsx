import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Mail } from "lucide-react";

// Social icons as simple SVG components
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-Founder",
    department: "Leadership",
    bio: "Former Google AI researcher with 15 years in enterprise automation. Built and sold two AI startups before founding Netwit. Stanford MBA.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Marcus Webb",
    role: "CTO & Co-Founder",
    department: "Leadership",
    bio: "Ex-Amazon ML engineer. Architected systems processing 1B+ events/day. Published researcher in distributed systems. UBC Sauder MBA.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Priya Sharma",
    role: "VP of Operations",
    department: "Operations",
    bio: "Previously led transformation at Deloitte with 200+ enterprise clients. Expert in scaling operations and process excellence. PMP certified.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Kim",
    role: "VP of Sales",
    department: "Sales",
    bio: "Built sales teams at three SaaS unicorns. Expert in enterprise sales, channel partnerships, and revenue operations. 2x VP Sales.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sofia Rodriguez",
    role: "VP of Engineering",
    department: "Engineering",
    bio: "Led engineering at two successful AI startups. Expert in building high-performance ML infrastructure and multi-agent systems.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "James Liu",
    role: "Head of AI Research",
    department: "Engineering",
    bio: "PhD in Machine Learning from MIT. Published 20+ papers in top-tier venues. Focuses on making LLMs more reliable for enterprise use.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Emma Wilson",
    role: "Head of Customer Success",
    department: "Customer Success",
    bio: "Former customer success leader at Salesforce and HubSpot. Expert in onboarding, retention, and driving customer ROI.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Raj Patel",
    role: "Head of Product",
    department: "Product",
    bio: "Product leader with experience at Google and two YC-backed startups. Passionate about building products people actually use.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    linkedin: "#",
    twitter: "#",
  },
];

const departments = [
  { name: "Leadership", count: 2 },
  { name: "Engineering", count: 4 },
  { name: "Sales", count: 2 },
  { name: "Operations", count: 2 },
  { name: "Customer Success", count: 2 },
  { name: "Product", count: 1 },
];

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Our Team</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                The People Behind
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Netwit
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                A diverse team of builders, researchers, and operators united by a shared vision: making AI automation accessible to every business.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Stats */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "50+", label: "Team Members" },
                { value: "12", label: "Countries Represented" },
                { value: "60%", label: "Remote Employees" },
                { value: "4.8/5", label: "Glassdoor Rating" },
              ].map((stat, index) => (
                <AnimatedSection key={stat.label} delay={index * 100}>
                  <div className="text-center">
                    <p className="text-4xl font-bold font-[var(--font-syne)] bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </p>
                    <p className="text-slate-600">{stat.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">By Department</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Where We Work
                </h2>
              </div>
            </AnimatedSection>
            <div className="flex flex-wrap justify-center gap-4">
              {departments.map((dept) => (
                <div
                  key={dept.name}
                  className="px-6 py-3 bg-white border border-slate-200 rounded-full text-center"
                >
                  <span className="font-medium text-slate-900">{dept.name}</span>
                  <span className="text-slate-400 ml-2">({dept.count})</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Meet Everyone</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  The Full Team
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((person, index) => (
                <AnimatedSection key={person.name} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all">
                    <div
                      className="h-56 bg-cover bg-center"
                      style={{ backgroundImage: `url(${person.image})` }}
                    />
                    <div className="p-6">
                      <Badge variant="default" className="text-xs mb-3">{person.department}</Badge>
                      <h3 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-1">
                        {person.name}
                      </h3>
                      <p className="text-sm text-blue-600 mb-3">{person.role}</p>
                      <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                        {person.bio}
                      </p>
                      <div className="flex items-center gap-3">
                        <a
                          href={person.linkedin}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors"
                          aria-label={`${person.name} LinkedIn`}
                        >
                          <LinkedinIcon className="w-4 h-4" />
                        </a>
                        <a
                          href={person.twitter}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors"
                          aria-label={`${person.name} Twitter`}
                        >
                          <TwitterIcon className="w-4 h-4" />
                        </a>
                        <a
                          href={`mailto:${person.name.toLowerCase().replace(' ', '.')}@netwit.ca`}
                          className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-100 hover:text-blue-600 transition-colors"
                          aria-label={`Email ${person.name}`}
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Culture */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <AnimatedSection>
                <div>
                  <SectionLabel className="mb-4">Life at Netwit</SectionLabel>
                  <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                    Built by Builders, for Builders
                  </h2>
                  <p className="text-lg text-slate-600 mb-6">
                    We believe the best AI comes from diverse teams with different perspectives. That&apos;s why we&apos;re remote-first, async-friendly, and committed to creating an environment where everyone can do their best work.
                  </p>
                  <p className="text-lg text-slate-600 mb-8">
                    Whether you&apos;re a night owl or an early bird, a deep thinker or a rapid executor, you&apos;ll find your place here. We hire for excellence, not hours logged.
                  </p>
                  <Link href="/careers">
                    <Button>
                      View Open Positions
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <p className="text-4xl font-bold mb-1">60%</p>
                    <p className="text-sm text-white/80">Work fully remote</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <p className="text-4xl font-bold mb-1">4.8</p>
                    <p className="text-sm text-white/80">Glassdoor rating</p>
                  </div>
                  <div className="bg-gradient-to-br from-teal-600 to-emerald-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <p className="text-4xl font-bold mb-1">$2K</p>
                    <p className="text-sm text-white/80">Learning budget/person</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-6 text-white aspect-square flex flex-col justify-end">
                    <p className="text-4xl font-bold mb-1">12</p>
                    <p className="text-sm text-white/80">Countries represented</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Join CTA */}
        <section className="relative py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="text-white">
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Want to Join the Team?
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  We&apos;re always looking for exceptional people who share our vision. Check out our open positions.
                </p>
                <Link href="/careers">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    View Open Positions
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

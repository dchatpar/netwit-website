"use client";

import Link from "next/link";
import { AgentNetworkCanvas } from "@/components/canvas/AgentNetworkCanvas";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BentoGrid, BentoItem } from "@/components/layout/BentoGrid";
import { Timeline } from "@/components/ui/Timeline";
import { Marquee } from "@/components/ui/Marquee";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { GradientText } from "@/components/ui/GlowBorder";
import {
  BrainCircuit,
  Zap,
  Target,
  Database,
  ChevronRight,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";

// Agent data for marquee
const agents = [
  { name: "Prospector", role: "Lead Discovery", metric: "340%" },
  { name: "Qualifier", role: "Lead Scoring", metric: "91%" },
  { name: "Outreach", role: "Multi-channel", metric: "2.4×" },
  { name: "Scheduler", role: "Meeting Booking", metric: "85%" },
  { name: "Nurturer", role: "Follow-up", metric: "3×" },
  { name: "Reporter", role: "Analytics", metric: "Real-time" },
  { name: "Support", role: "24/7 Service", metric: "95%" },
  { name: "Integrator", role: "CRM Sync", metric: "Seamless" },
];

// Services data
const services = [
  {
    icon: <BrainCircuit className="w-8 h-8 text-blue-600" />,
    title: "Agentic Workflow Design",
    description: "Design end-to-end multi-agent systems that think, decide, and execute autonomously.",
    tag: "CORE SERVICE",
  },
  {
    icon: <Target className="w-8 h-8 text-cyan-600" />,
    title: "AI Sales Development",
    description: "AI SDR agents that prospect, qualify, and follow-up 24/7 without human intervention.",
    tag: "HIGH DEMAND",
  },
  {
    icon: <Zap className="w-8 h-8 text-teal-600" />,
    title: "Marketing Automation",
    description: "Orchestrate campaigns across email, WhatsApp, and SMS with adaptive personalization.",
    tag: "POPULAR",
  },
  {
    icon: <Database className="w-8 h-8 text-purple-600" />,
    title: "Lead Generation",
    description: "Deliver qualified, enriched leads straight to your inbox with ICP scoring.",
    tag: "ROI+",
  },
];

// Timeline steps
const timelineSteps = [
  {
    step: 1,
    title: "Discover & Audit",
    description:
      "We map your existing processes, identify bottlenecks, and model the ROI of automation opportunities. Deliverable: Process Audit Report + ROI Model.",
  },
  {
    step: 2,
    title: "Architect",
    description:
      "Design your multi-agent system with data flows, trigger conditions, escalation rules, and compliance checkpoints. Deliverable: Architecture Document + Agent Blueprint.",
  },
  {
    step: 3,
    title: "Build & Configure",
    description:
      "Construct agents on our enterprise workflow platform, connect APIs, and configure communication channels. Deliverable: Staging Environment + Test Plan.",
  },
  {
    step: 4,
    title: "Test & Validate",
    description:
      "Run stress tests, edge cases, and simulations with human-in-loop review. Security audit and performance benchmarking. Deliverable: QA Report + Sign-off.",
  },
  {
    step: 5,
    title: "Deploy & Manage",
    description:
      "Go live with 24/7 monitoring, dashboard access, and a dedicated account manager. Monthly optimization and quarterly strategy reviews. Deliverable: Live Agents + Managed Ops Plan.",
  },
];

// Industries
const industries = [
  { name: "Real Estate", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80", priority: true },
  { name: "Healthcare", image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80" },
  { name: "Legal & Immigration", image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80" },
  { name: "Financial Services", image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80" },
  { name: "eCommerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80" },
  { name: "Logistics", image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&q=80" },
];

// Case studies
const caseStudies = [
  {
    industry: "Real Estate",
    title: "Vancouver Brokerage 3× Lead Volume",
    description: "Automated lead capture, qualification, and nurturing increased qualified leads by 340%.",
    metric1: "340%",
    metric1Label: "Lead Increase",
    metric2: "67%",
    metric2Label: "Faster Response",
    metric3: "2.4×",
    metric3Label: "More Deals",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  },
  {
    industry: "Healthcare",
    title: "Clinic Reduces No-Shows by 91%",
    description: "AI appointment reminders and patient follow-up automation dramatically reduced no-show rates.",
    metric1: "91%",
    metric1Label: "No-Show Reduction",
    metric2: "40hrs",
    metric2Label: "Admin Saved/Week",
    metric3: "88%",
    metric3Label: "Patient Satisfaction",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
  },
  {
    industry: "Immigration",
    title: "3× Faster Case Processing",
    description: "Automated client intake, document collection, and status updates accelerated processing.",
    metric1: "3×",
    metric1Label: "Faster Processing",
    metric2: "88%",
    metric2Label: "Client Satisfaction",
    metric3: "95%",
    metric3Label: "Retention",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  },
];

// Testimonials
const testimonials = [
  {
    quote: "Netwit's agents transformed our sales process. We went from 20 leads a week to over 80 qualified leads, with zero additional headcount.",
    author: "Sarah Chen",
    role: "VP Sales, Meridian Realty Group",
    rating: 5,
  },
  {
    quote: "The ROI was immediate. Within 60 days, our team was spending 80% less time on admin and 100% more time closing deals.",
    author: "Dr. Raj Patel",
    role: "Clinic Director, HealthFirst Medical",
    rating: 5,
  },
  {
    quote: "Finally, an AI partner that delivers on their promises. The agents work 24/7 and our conversion rates have never been higher.",
    author: "Michael Torres",
    role: "CEO, Apex Immigration Services",
    rating: 5,
  },
];

export function PremiumHome() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
          {/* Animated background gradient mesh - nearly transparent */}
          <div className="absolute inset-0 gradient-mesh opacity-5" />

          {/* Agent network canvas - minimal opacity */}
          <div className="absolute inset-0 opacity-10">
            <AgentNetworkCanvas />
          </div>

          {/* Solid white overlay - no gradient */}
          <div className="absolute inset-0 bg-white" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-40 text-center">
            {/* Badge */}
            <AnimatedSection delay={0}>
              <div className="mb-8">
                <Badge 
                  variant="blue" 
                  className="px-4 py-2 text-sm font-medium shadow-lg"
                >
                  <span className="relative flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                    </span>
                    Agentic AI Automation · Vancouver, Canada
                  </span>
                </Badge>
              </div>
            </AnimatedSection>

            {/* Animated headline */}
            <AnimatedSection delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-[family-name:var(--font-syne)] text-slate-900 leading-[1.1] tracking-tight mb-8">
                <AnimatedText 
                  text="Your Business Runs." 
                  animation="slide-up" 
                  delay={200}
                  className="block"
                />
                <GradientText 
                  colors={["#0057FF", "#00A3CC", "#7C3AED"]}
                  className="block mt-2"
                >
                  Our Agents Run It Better.
                </GradientText>
              </h1>
            </AnimatedSection>

            {/* Subheadline */}
            <AnimatedSection delay={400}>
              <p className="text-lg md:text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
                Intelligent multi-agent automation systems that run your sales, marketing,
                and operations autonomously — <span className="text-blue-600 font-medium">24/7, 365 days a year.</span>
              </p>
            </AnimatedSection>

            {/* CTA Buttons */}
            <AnimatedSection delay={500}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link href="/contact">
                  <Button 
                    size="xl" 
                    variant="gradient"
                    icon={<ArrowRight className="w-5 h-5" />}
                    iconPosition="right"
                    className="shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/30"
                  >
                    Book Free AI Audit
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button 
                    size="xl" 
                    variant="outline"
                    icon={<ChevronRight className="w-5 h-5" />}
                    iconPosition="right"
                  >
                    See How It Works
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            {/* Trust strip */}
            <AnimatedSection delay={600}>
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">1,000+ Businesses Automated</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">Google Partner</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  <span className="font-medium">10 Years Expertise</span>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="scroll-indicator" />
          </div>
        </section>

        {/* Stats Bar */}
        <section className="relative py-20 bg-gradient-to-b from-slate-50 to-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
              <StatsCounter value={1000} suffix="+" label="Businesses Automated" />
              <StatsCounter value={50} suffix="M+" label="Actions Executed" />
              <StatsCounter value={95} suffix="%" label="Client Retention" />
              <StatsCounter value={10} suffix="+" label="Years Expertise" />
            </div>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="relative py-16 md:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-24">
                <SectionLabel className="justify-center mb-4">What We Build</SectionLabel>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-6">
                  Eight Automation Domains.
                  <br />
                  <span className="text-gradient">One AI Workforce.</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                  From lead generation to customer service, we deploy specialized AI agents
                  that work together as a unified system.
                </p>
              </div>
            </AnimatedSection>

            <BentoGrid cols={2} gap="lg" className="max-w-5xl mx-auto">
              {services.map((service, index) => (
                <AnimatedSection key={service.title} delay={index * 100}>
                  <BentoItem className="h-full group cursor-pointer bg-white border border-slate-200 rounded-2xl p-10 hover:shadow-xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex flex-col h-full">
                      <div className="flex items-center justify-between mb-4">
                        {service.icon}
                        <Badge variant="blue">{service.tag}</Badge>
                      </div>
                      <h3 className="text-2xl font-semibold font-[family-name:var(--font-syne)] text-slate-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-base text-slate-600 flex-grow">
                        {service.description}
                      </p>
                      <div className="mt-4 flex items-center text-blue-600 text-sm font-medium group-hover:gap-2 transition-all">
                        <span>Explore service</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </BentoItem>
                </AnimatedSection>
              ))}

              {/* Large feature card */}
              <AnimatedSection delay={400}>
                <BentoItem colSpan="2" className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-2xl">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,87,255,0.1),transparent_50%)]" />
                  <div className="relative z-10 p-8">
                    <Badge variant="blue" className="mb-4">CORE OFFERING</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-4">
                      Multi-Agent Orchestration
                    </h3>
                    <p className="text-slate-600 mb-6 max-w-xl">
                      Our flagship service. We design and deploy interconnected AI agent systems
                      where multiple agents work in parallel, share context, and handle complex
                      workflows autonomously — from trigger to resolution.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {["Reasoning", "Memory", "Orchestration", "Escalation"].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-[family-name:var(--font-mono)] bg-white border border-slate-200 rounded-full text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </BentoItem>
              </AnimatedSection>
            </BentoGrid>

            <div className="text-center mt-12">
              <Link href="/services">
                <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Our Process</SectionLabel>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-6">
                  From Idea to Autonomous Operation
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  A structured 5-phase methodology that takes you from discovery to live agents in weeks.
                </p>
              </div>
            </AnimatedSection>

            <Timeline steps={timelineSteps} className="max-w-4xl mx-auto" />

            <div className="text-center mt-16">
              <Link href="/how-it-works">
                <Button variant="gradient" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">
                  Learn More About Our Process
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Agent Showcase Marquee */}
        <section className="relative py-20 overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
            <AnimatedSection>
              <div className="text-center">
                <SectionLabel className="justify-center mb-4">Meet Your Agents</SectionLabel>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-syne)] text-slate-900">
                  Specialized AI. Working Together.
                </h2>
              </div>
            </AnimatedSection>
          </div>

          <Marquee
            items={agents.map((agent) => (
              <div
                key={agent.name}
                className="flex items-center gap-4 px-6 py-5 bg-white border border-slate-200 rounded-2xl min-w-[220px] hover:shadow-lg hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25">
                  <BrainCircuit className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 font-[family-name:var(--font-syne)]">{agent.name}</p>
                  <p className="text-xs text-slate-500 font-[family-name:var(--font-mono)]">{agent.role}</p>
                </div>
                <Badge variant="teal" className="ml-auto">{agent.metric}</Badge>
              </div>
            ))}
            speed={50}
          />
        </section>

        {/* Industries Grid */}
        <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Industries</SectionLabel>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-6">
                  Built for Your World
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Industry-specific automation playbooks developed from real-world expertise.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {industries.map((industry, index) => (
                <AnimatedSection
                  key={industry.name}
                  delay={index * 100}
                  className={industry.priority ? "md:col-span-2 md:row-span-2" : ""}
                >
                  <Link
                    href={`/industries/${industry.name.toLowerCase().replace(/ & /g, "-")}`}
                    className="group relative block h-full min-h-[200px] md:min-h-[300px] overflow-hidden rounded-2xl"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 ken-burns"
                      style={{ backgroundImage: `url(${industry.image})` }}
                    />
                    {/* Light overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/20" />
                    <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/10 transition-colors duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <Badge variant={industry.priority ? "blue" : "default"} className="mb-3 bg-white/90 text-slate-900 border-slate-200">
                        {industry.priority ? "PRIORITY" : "INDUSTRY"}
                      </Badge>
                      <h3 className="text-xl md:text-2xl font-semibold font-[family-name:var(--font-syne)] text-slate-900">
                        {industry.name}
                      </h3>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="relative py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Case Studies</SectionLabel>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-6">
                  Real Results. Real Businesses.
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-8">
              {caseStudies.map((study, index) => (
                <AnimatedSection key={study.title} delay={index * 100}>
                  <div className="group h-full bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-2">
                    <div className="relative h-56 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(${study.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
                      <Badge variant="blue" className="absolute top-4 left-4 bg-white/90 text-slate-900 border-slate-200">
                        {study.industry}
                      </Badge>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold font-[family-name:var(--font-syne)] text-slate-900 mb-2">
                        {study.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-6">
                        {study.description}
                      </p>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-2xl md:text-3xl font-bold text-blue-600 font-[family-name:var(--font-syne)]">{study.metric1}</p>
                          <p className="text-xs text-slate-500">{study.metric1Label}</p>
                        </div>
                        <div>
                          <p className="text-2xl md:text-3xl font-bold text-cyan-600 font-[family-name:var(--font-syne)]">{study.metric2}</p>
                          <p className="text-xs text-slate-500">{study.metric2Label}</p>
                        </div>
                        <div>
                          <p className="text-2xl md:text-3xl font-bold text-teal-600 font-[family-name:var(--font-syne)]">{study.metric3}</p>
                          <p className="text-xs text-slate-500">{study.metric3Label}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/case-studies">
                <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                  View All Case Studies
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Testimonials</SectionLabel>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-6">
                  What Our Clients Say
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <AnimatedSection key={testimonial.author} delay={index * 100}>
                  <div className="h-full p-8 bg-white border border-slate-200 rounded-3xl hover:shadow-xl hover:border-blue-200 transition-all duration-300">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-teal-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 mb-6 leading-relaxed text-lg">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-500/25">
                        {testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{testimonial.author}</p>
                        <p className="text-sm text-slate-500">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-16 md:py-32 overflow-hidden bg-white">
          {/* Background effects */}
          <div className="absolute inset-0 gradient-mesh opacity-30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-100 rounded-full blur-[150px] opacity-40" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="purple" className="mb-8 px-4 py-2">
                Limited Availability
              </Badge>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-syne)] text-slate-900 mb-8 leading-tight">
                Your Competitors Are Already Using AI Agents.
                <br />
                <span className="text-gradient">Are You?</span>
              </h2>
              <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
                Don&apos;t get left behind. Book your free 60-minute AI audit and discover
                how much of your business could be running autonomously.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <Link href="/contact">
                  <Button 
                    size="xl" 
                    variant="gradient"
                    icon={<ArrowRight className="w-5 h-5" />}
                    iconPosition="right"
                    className="shadow-xl shadow-blue-500/25"
                  >
                    Book Your Free Audit
                  </Button>
                </Link>
                <Link href="tel:+16047229996">
                  <Button size="xl" variant="outline" icon={
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  }>
                    Call +1 604 722-9996
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-slate-500 font-[family-name:var(--font-mono)]">
                No commitment. 60-min session. 2 business days.
              </p>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

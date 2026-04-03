import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Mail, MessageSquare, Smartphone } from "lucide-react";

const features = [
  { title: "Audience Segmentation", description: "AI-powered segmentation based on behavior and demographics", metric: "4.2×" },
  { title: "Campaign Creation", description: "Automated campaign creation with personalized content", metric: "80%" },
  { title: "A/B Testing", description: "Agent-driven testing that optimizes in real-time", metric: "35%" },
  { title: "Send Time Optimization", description: "AI determines optimal send times for each subscriber", metric: "2.3×" },
];

const channels = [
  { name: "Email", icon: Mail, color: "#0057FF" },
  { name: "WhatsApp", icon: MessageSquare, color: "#25D366" },
  { name: "SMS", icon: Smartphone, color: "#00D4FF" },
];

export default function MarketingAutomationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="teal" className="mb-4">POPULAR</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                One Agent. Every Channel.
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Always Personalized.
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                AI marketing agents that orchestrate campaigns across email, WhatsApp, and SMS —
                adapting content, timing, and channel based on individual prospect behavior.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Marketing Audit
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Features</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  What Marketing Agents Do
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={index * 100}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl text-center">
                    <p className="text-3xl font-bold text-blue-600 font-[var(--font-syne)] mb-2">
                      {feature.metric}
                    </p>
                    <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600">{feature.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Channels</SectionLabel>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-8">
                Multi-Channel Orchestration
              </h2>
              <div className="flex justify-center gap-6">
                {channels.map((channel) => (
                  <div key={channel.name} className="flex items-center gap-3 px-6 py-4 rounded-xl" style={{ backgroundColor: `${channel.color}15` }}>
                    <channel.icon className="w-6 h-6" style={{ color: channel.color }} />
                    <span className="text-slate-900">{channel.name}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Ready to Scale Your Marketing?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free marketing automation audit and discover how AI can transform your campaigns.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Marketing Audit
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

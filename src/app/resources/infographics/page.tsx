import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Download, Image, BarChart3, Users, Clock, Zap } from "lucide-react";

const infographics = [
  {
    title: "AI Automation Maturity Model",
    description: "Assess where your organization stands and what steps to take to reach the next level of AI maturity.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    topics: ["Strategy", "Assessment"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI Maturity Model",
  },
  {
    title: "The Cost of Manual Processes",
    description: "Visual breakdown of how much time and money businesses lose to manual, repetitive tasks every year.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
    topics: ["ROI", "Finance"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Cost of Manual Processes",
  },
  {
    title: "AI Agent Architecture Patterns",
    description: "Common architectural patterns for multi-agent systems, from simple sequential to complex hierarchical.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    topics: ["Technical", "Architecture"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Agent Architecture",
  },
  {
    title: "The AI Implementation Roadmap",
    description: "12-step visual guide to implementing AI automation in your organization, from discovery to scale.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    topics: ["Implementation", "Getting Started"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Implementation Roadmap",
  },
  {
    title: "Key Metrics for AI Projects",
    description: "Track the right KPIs for your AI automation initiatives with this visual metrics framework.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    topics: ["Analytics", "Metrics"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI Metrics Framework",
  },
  {
    title: "AI Tool Landscape 2025",
    description: "Comprehensive visual map of the AI automation tools and platforms available by category.",
    image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&q=80",
    topics: ["Tools", "Landscape"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI Tool Landscape",
  },
];

export default function InfographicsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Infographics</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                AI Automation
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  In One View
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Visual guides, frameworks, and reference sheets to help you understand and communicate AI automation concepts.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Infographics Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {infographics.map((item, index) => (
                <AnimatedSection key={item.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-all hover:shadow-lg">
                    <div
                      className="h-48 bg-cover bg-center relative"
                      style={{ backgroundImage: `url(${item.image})` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex flex-wrap gap-2">
                          {item.topics.map((topic) => (
                            <span key={topic} className="px-2 py-1 bg-white/90 text-slate-700 rounded text-xs font-medium">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h2 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                        {item.title}
                      </h2>
                      <p className="text-sm text-slate-600 mb-4">
                        {item.description}
                      </p>
                      <a href={item.downloadUrl}>
                        <Button variant="outline" size="sm" className="w-full">
                          <Download className="mr-2 w-4 h-4" />
                          Download PNG
                        </Button>
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Requests */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12">
                <Image className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Need Custom Infographics?
                </h2>
                <p className="text-slate-600 mb-6">
                  We can create custom visual content tailored to your industry, company, or specific use case. Perfect for presentations and sales materials.
                </p>
                <Link href="/contact">
                  <Button>
                    Request Custom Graphic
                    <ArrowRight className="ml-2 w-4 h-4" />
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

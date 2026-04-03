import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, FileText, Download, Users } from "lucide-react";

const whitepapers = [
  {
    title: "The State of AI Automation in 2025",
    description: "A comprehensive analysis of how businesses are deploying AI agents, the ROI they're achieving, and the key trends shaping the industry.",
    pages: 42,
    readers: 12500,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    topics: ["Industry Report", "AI Agents", "Market Research"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: State of AI Automation 2025",
  },
  {
    title: "Building Enterprise-Grade Multi-Agent Systems",
    description: "A technical deep-dive into designing, deploying, and managing multi-agent architectures for mission-critical business workflows.",
    pages: 38,
    readers: 8200,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    topics: ["Technical", "Architecture", "Enterprise"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Enterprise Multi-Agent Systems",
  },
  {
    title: "AI Governance & Compliance Playbook",
    description: "Everything you need to know about implementing AI automation while maintaining compliance with PIPEDA, HIPAA, SOC 2, and other frameworks.",
    pages: 35,
    readers: 6800,
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    topics: ["Compliance", "Security", "Governance"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI Governance Playbook",
  },
  {
    title: "The ROI of AI Automation: A CFO's Guide",
    description: "How to measure, report, and communicate the financial impact of AI automation initiatives to stakeholders and board members.",
    pages: 28,
    readers: 5400,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    topics: ["ROI", "Finance", "Strategy"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: ROI of AI Automation",
  },
];

export default function WhitepapersPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Whitepapers</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                In-Depth Research &
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Technical Guides
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Comprehensive research papers, technical guides, and industry analysis to help you make informed decisions about AI automation.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Whitepapers Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {whitepapers.map((paper, index) => (
                <AnimatedSection key={paper.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-all hover:shadow-lg h-full flex flex-col">
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${paper.image})` }}
                    />
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {paper.topics.map((topic) => (
                          <Badge key={topic} variant="outline" className="text-xs">{topic}</Badge>
                        ))}
                      </div>
                      <h2 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                        {paper.title}
                      </h2>
                      <p className="text-slate-600 mb-6 flex-grow">
                        {paper.description}
                      </p>
                      <div className="flex items-center gap-6 text-sm text-slate-500 mb-6">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span>{paper.pages} pages</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{paper.readers.toLocaleString()} readers</span>
                        </div>
                      </div>
                      <a href={paper.downloadUrl}>
                        <Button className="w-full">
                          <Download className="mr-2 w-4 h-4" />
                          Download Free
                        </Button>
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-white">
                <h2 className="text-3xl font-bold font-[var(--font-syne)] mb-4">
                  Want Custom Research?
                </h2>
                <p className="text-lg text-white/80 mb-6">
                  Need specific analysis for your industry or use case? Our team can provide customized research and benchmarking.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    Talk to Our Team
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

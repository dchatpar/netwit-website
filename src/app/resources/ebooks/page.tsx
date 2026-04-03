import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, BookOpen, Download, Clock, Star, Zap, Target, MessageSquare } from "lucide-react";

const ebooks = [
  {
    title: "The AI-Powered Business: A Practical Guide",
    description: "A step-by-step guide to identifying automation opportunities, selecting the right AI tools, and building your first autonomous workflows.",
    readTime: "2 hours",
    rating: 4.9,
    reviews: 847,
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80",
    topics: ["Beginner", "Getting Started", "Strategy"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI-Powered Business Guide",
  },
  {
    title: "Conversational AI for Customer Experience",
    description: "How to build chatbots and voice assistants that actually work — from design principles to deployment and optimization.",
    readTime: "90 min",
    rating: 4.8,
    reviews: 523,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
    topics: ["Conversational AI", "CX", "Chatbots"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Conversational AI Guide",
  },
  {
    title: "Lead Generation in the Age of AI",
    description: "Traditional lead gen is dead. Learn how AI agents are finding, qualifying, and nurturing leads 24/7 without human intervention.",
    readTime: "75 min",
    rating: 4.9,
    reviews: 412,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    topics: ["Lead Gen", "Sales", "AI SDR"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Lead Generation AI Guide",
  },
  {
    title: "Automating Professional Services",
    description: "A playbook for law firms, consultancies, and agencies looking to scale operations with AI agents without sacrificing quality.",
    readTime: "2.5 hours",
    rating: 4.7,
    reviews: 298,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    topics: ["Professional Services", "Agency", "Operations"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Professional Services Automation",
  },
  {
    title: "The Minimalist Marketer's AI Stack",
    description: "How small marketing teams can punch above their weight with the right AI tools — automation workflows, content generation, and analytics.",
    readTime: "60 min",
    rating: 4.8,
    reviews: 634,
    image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&q=80",
    topics: ["Marketing", "Small Business", "Tools"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: Minimalist Marketer AI Stack",
  },
  {
    title: "AI Ethics for Business Leaders",
    description: "A no-nonsense guide to building AI systems that are fair, transparent, and accountable — without slowing down innovation.",
    readTime: "80 min",
    rating: 4.9,
    reviews: 341,
    image: "https://images.unsplash.com/photo-2017507378523-6f3f8e8c2d2b?w=600&q=80",
    topics: ["Ethics", "Leadership", "Governance"],
    downloadUrl: "mailto:resources@netwit.ca?subject=Download: AI Ethics Guide",
  },
];

export default function EbooksPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Ebooks</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Learn AI Automation
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  At Your Own Pace
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Practical ebooks written for business leaders, not engineers. Learn the concepts, strategies, and tactics of AI automation.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Featured */}
        <section className="relative py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl p-8 md:p-12 text-white">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <Badge variant="outline" className="border-white/30 text-white mb-4">Featured</Badge>
                    <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                      The AI-Powered Business: A Practical Guide
                    </h2>
                    <p className="text-lg text-white/80 mb-6">
                      Our most comprehensive ebook covering everything from identifying automation opportunities to measuring ROI. Perfect for getting started with AI.
                    </p>
                    <div className="flex items-center gap-6 mb-6">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-white/70" />
                        <span className="text-white/70">{ebooks[0]?.readTime || "2 hours"} read</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-white/70" />
                        <span className="text-white/70">4.9 rating</span>
                      </div>
                    </div>
                    <a href="mailto:resources@netwit.ca?subject=Download: AI-Powered Business Guide">
                      <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                        <Download className="mr-2 w-5 h-5" />
                        Download Free
                      </Button>
                    </a>
                  </div>
                  <div className="hidden md:block">
                    <div className="bg-white/10 backdrop-blur rounded-2xl p-8 aspect-[4/3] flex items-center justify-center">
                      <BookOpen className="w-32 h-32 text-white/30" />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* All Ebooks */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">All Ebooks</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Browse Our Library
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ebooks.map((ebook, index) => (
                <AnimatedSection key={ebook.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-blue-300 transition-all hover:shadow-lg h-full flex flex-col">
                    <div
                      className="h-40 bg-cover bg-center relative"
                      style={{ backgroundImage: `url(${ebook.image})` }}
                    >
                      <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center gap-1 shadow">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-medium text-slate-900">{ebook.rating}</span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {ebook.topics.map((topic) => (
                          <span key={topic} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                            {topic}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                        {ebook.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4 flex-grow">
                        {ebook.description}
                      </p>
                      <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{ebook.readTime}</span>
                        </div>
                        <span>{ebook.reviews} reviews</span>
                      </div>
                      <a href={ebook.downloadUrl}>
                        <Button variant="outline" className="w-full">
                          <Download className="mr-2 w-4 h-4" />
                          Download
                        </Button>
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12">
                <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Get New Ebooks First
                </h2>
                <p className="text-slate-600 mb-6">
                  Subscribe to our newsletter and get notified when we release new ebooks, guides, and resources.
                </p>
                <Link href="/contact">
                  <Button>
                    Subscribe to Updates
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

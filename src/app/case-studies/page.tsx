import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Filter } from "lucide-react";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "AI Automation Case Studies | Real Results from Real Businesses",
  description:
    "See how leading businesses across Real Estate, Healthcare, Legal & Immigration, and more have achieved 340% lead increases, 91% no-show reductions, and 3× faster processing with Netwit's AI automation.",
  alternates: {
    canonical: "https://netwit.ca/case-studies",
  },
  openGraph: {
    title: "AI Automation Case Studies | Netwit",
    description:
      "Real results from real businesses. See how Netwit's AI automation delivers measurable ROI.",
    url: "https://netwit.ca/case-studies",
  },
};

const industries = ["All", "Real Estate", "Healthcare", "Legal & Immigration", "Financial Services", "eCommerce", "Logistics"];

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Case Studies</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Real Results. Real Businesses.
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                See how leading businesses across industries have transformed their operations
                with Netwit&apos;s agentic AI automation.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Filter Bar */}
        <section className="sticky top-20 z-40 py-4 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="w-4 h-4 text-slate-600 flex-shrink-0" />
              {industries.map((industry) => (
                <button
                  key={industry}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                    industry === "All"
                      ? "bg-[#0057FF] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {caseStudies.map((study, index) => (
                <AnimatedSection key={study.title} delay={index * 100}>
                  <div className="group h-full bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(${study.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] to-transparent" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge variant="cyan">{study.industry}</Badge>
                        {study.comingSoon && <Badge variant="purple">Coming Soon</Badge>}
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-slate-600 mb-2 font-[var(--font-jetbrains)]">
                        {study.client} · {study.location}
                      </p>
                      <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                        {study.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-6">
                        {study.description}
                      </p>
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <p className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">{study.metric1}</p>
                          <p className="text-xs text-slate-600">{study.metric1Label}</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">{study.metric2}</p>
                          <p className="text-xs text-slate-600">{study.metric2Label}</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">{study.metric3}</p>
                          <p className="text-xs text-slate-600">{study.metric3Label}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {study.services.map((service) => (
                          <span
                            key={service}
                            className="text-xs px-2 py-1 bg-slate-100 rounded-lg text-slate-600"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                      {!study.comingSoon && (
                        <Link
                          href={`/case-studies/${study.slug}`}
                          className="inline-flex items-center text-sm text-blue-600 hover:text-cyan-600 transition-colors"
                        >
                          Read Case Study
                          <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Ready to Write Your Own Success Story?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free AI audit and discover how automation can transform your business.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Your Free Audit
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

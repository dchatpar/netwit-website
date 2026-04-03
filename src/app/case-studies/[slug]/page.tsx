import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Quote } from "lucide-react";
import { getCaseStudyBySlug, getPublishedCaseStudies } from "@/lib/case-studies";

export async function generateStaticParams() {
  return getPublishedCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.client} — ${study.title} | Netwit Case Study`,
    description: study.description,
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const allStudies = getPublishedCaseStudies();
  const relatedStudies = allStudies.filter((cs) => cs.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${study.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B18]/90 to-[#050B18]/60" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="max-w-3xl">
              <div className="flex gap-2 mb-4">
                <Badge variant="cyan">{study.industry}</Badge>
              </div>
              <p className="text-slate-300 text-sm font-[var(--font-jetbrains)] mb-3">
                {study.client} · {study.location}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-white mb-6 leading-tight">
                {study.title}
              </h1>
              <p className="text-lg text-slate-300 mb-8">{study.description}</p>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-3xl font-bold text-blue-400 font-[var(--font-syne)]">{study.metric1}</p>
                  <p className="text-sm text-slate-400">{study.metric1Label}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-cyan-400 font-[var(--font-syne)]">{study.metric2}</p>
                  <p className="text-sm text-slate-400">{study.metric2Label}</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-teal-400 font-[var(--font-syne)]">{study.metric3}</p>
                  <p className="text-sm text-slate-400">{study.metric3Label}</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Challenge / Solution / Results */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <AnimatedSection>
                <div className="p-8 bg-slate-50 rounded-2xl h-full">
                  <Badge variant="blue" className="mb-4">The Challenge</Badge>
                  <p className="text-slate-600 leading-relaxed">{study.challenge}</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <div className="p-8 bg-slate-50 rounded-2xl h-full">
                  <Badge variant="cyan" className="mb-4">The Solution</Badge>
                  <p className="text-slate-600 leading-relaxed">{study.solution}</p>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <div className="p-8 bg-slate-50 rounded-2xl h-full">
                  <Badge variant="purple" className="mb-4">The Results</Badge>
                  <p className="text-slate-600 leading-relaxed">{study.results}</p>
                </div>
              </AnimatedSection>
            </div>

            {/* Services Used */}
            <AnimatedSection className="mb-16">
              <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Services Deployed
              </h2>
              <div className="flex flex-wrap gap-3">
                {study.services.map((service) => (
                  <Link key={service} href={`/services/${service.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                    <Button variant="outline" size="sm">
                      {service}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                ))}
              </div>
            </AnimatedSection>

            {/* Testimonial */}
            {study.testimonial && (
              <AnimatedSection className="mb-16">
                <div className="relative bg-slate-900 rounded-3xl p-10">
                  <Quote className="w-10 h-10 text-blue-400 mb-4" />
                  <blockquote className="text-xl md:text-2xl text-white font-[var(--font-syne)] leading-relaxed mb-6">
                    &ldquo;{study.testimonial.quote}&rdquo;
                  </blockquote>
                  <div>
                    <p className="text-white font-semibold">{study.testimonial.author}</p>
                    <p className="text-slate-400 text-sm">{study.testimonial.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            )}
          </div>
        </section>

        {/* Related Case Studies */}
        {relatedStudies.length > 0 && (
          <section className="relative py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedSection className="mb-12">
                <h2 className="text-3xl font-bold font-[var(--font-syne)] text-slate-900">
                  More Success Stories
                </h2>
              </AnimatedSection>
              <div className="grid md:grid-cols-2 gap-8">
                {relatedStudies.map((related, index) => (
                  <AnimatedSection key={related.slug} delay={index * 100}>
                    <Link
                      href={`/case-studies/${related.slug}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
                    >
                      <div className="relative h-40">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                          style={{ backgroundImage: `url(${related.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge variant="cyan" className="absolute top-4 left-4">{related.industry}</Badge>
                      </div>
                      <div className="p-6">
                        <p className="text-xs text-slate-500 mb-2 font-[var(--font-jetbrains)]">
                          {related.client} · {related.location}
                        </p>
                        <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                          {related.title}
                        </h3>
                        <div className="flex gap-4 mt-4">
                          <div>
                            <p className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">{related.metric1}</p>
                            <p className="text-xs text-slate-500">{related.metric1Label}</p>
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">{related.metric2}</p>
                            <p className="text-xs text-slate-500">{related.metric2Label}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="relative py-24">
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

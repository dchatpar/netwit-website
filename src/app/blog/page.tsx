import Link from "next/link";
import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "AI Automation Blog | Insights on Agentic AI & Workflow Automation",
  description:
    "Expert insights on agentic AI, workflow automation, lead generation, multi-agent systems, and business transformation. Stay ahead with Netwit's AI automation blog.",
  alternates: {
    canonical: "https://netwit.ca/blog",
  },
  openGraph: {
    title: "AI Automation Blog | Netwit",
    description:
      "Expert insights on agentic AI, workflow automation, and business transformation.",
    url: "https://netwit.ca/blog",
  },
};

const categories = [
  "All",
  "Agentic AI",
  "Workflow Automation",
  "Lead Generation",
  "Industry Insights",
  "Netwit News",
];

const featuredPost = blogPosts[0];
const posts = blogPosts.slice(1);

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <SectionLabel className="justify-center mb-4">Blog</SectionLabel>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Ideas That Move Business Forward
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Expert insights on agentic AI, workflow automation, lead generation, and business transformation.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Featured Post */}
        <section className="relative pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group block relative overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[2/1] md:aspect-[3/1]">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${featuredPost.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#050B18]/70 to-transparent" />
                  <div className="absolute inset-0 bg-[#0057FF]/0 group-hover:bg-blue-50 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <Badge variant="cyan" className="mb-4">{featuredPost.category}</Badge>
                    <h2 className="text-2xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900 mb-4 max-w-3xl">
                      {featuredPost.title}
                    </h2>
                    <p className="text-slate-600 mb-6 max-w-2xl hidden md:block">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {featuredPost.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {featuredPost.readTime}
                      </span>
                      <span>{featuredPost.date}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          </div>
        </section>

        {/* Category Filter */}
        <section className="sticky top-20 z-40 py-4 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                    category === "All"
                      ? "bg-[#0057FF] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <AnimatedSection key={post.title} delay={index * 50}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url(${post.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] to-transparent" />
                    </div>
                    <div className="p-6">
                      <Badge variant="cyan" className="mb-3">{post.category}</Badge>
                      <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900 mb-2 line-clamp-2 group-hover:text-cyan-600 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {post.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </Link>
                </AnimatedSection>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline">
                Load More Articles
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                Stay Ahead of the Curve
              </h2>
              <p className="text-slate-600 mb-8">
                Get the latest insights on AI automation delivered to your inbox. Weekly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-900 placeholder-[#6B7A99] focus:outline-none focus:border-[#0057FF] transition-colors"
                />
                <Button>Subscribe</Button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

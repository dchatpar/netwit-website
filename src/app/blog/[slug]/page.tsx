import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Clock, User, Calendar, ArrowLeft } from "lucide-react";
import { blogPosts, getBlogPostBySlug, getAllBlogSlugs } from "@/lib/blog-posts";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Netwit Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = blogPosts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 3);
  const otherPosts = relatedPosts.length > 0
    ? relatedPosts
    : blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${post.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/90 via-[#050B18]/70 to-[#050B18]/40" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <Link
                href="/blog"
                className="inline-flex items-center text-sm text-slate-300 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to Blog
              </Link>
              <Badge variant="cyan" className="mb-4">{post.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[var(--font-syne)] text-white mb-6 leading-tight">
                {post.title}
              </h1>
              <p className="text-lg text-slate-300 mb-8">{post.excerpt}</p>
              <div className="flex items-center gap-6 text-sm text-slate-400">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Article Content */}
        <section className="relative py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-[1fr_320px] gap-12">
              {/* Main Content */}
              <AnimatedSection>
                <article
                  className="prose prose-slate max-w-none prose-headings:font-[family-name:var(--font-syne)] prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600 prose-strong:text-slate-900"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </AnimatedSection>

              {/* Sidebar */}
              <aside className="space-y-8">
                <AnimatedSection>
                  <div className="bg-slate-50 rounded-2xl p-6">
                    <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-4">
                      About the Author
                    </h3>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {post.author.split(" ").map((n) => n[0]).join("")}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{post.author}</p>
                    </div>
                    <p className="text-sm text-slate-600">
                      AI automation expert at Netwit, helping businesses transform operations with intelligent workflows.
                    </p>
                  </div>
                </AnimatedSection>

                <AnimatedSection delay={100}>
                  <div className="bg-slate-50 rounded-2xl p-6">
                    <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-4">
                      Ready to Automate?
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      Book a free AI audit and discover how automation can transform your business.
                    </p>
                    <Link href="/contact">
                      <Button size="sm" className="w-full">
                        Book Free Audit
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </AnimatedSection>
              </aside>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {otherPosts.length > 0 && (
          <section className="relative py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <AnimatedSection className="mb-10">
                <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900">
                  Related Articles
                </h2>
              </AnimatedSection>
              <div className="grid md:grid-cols-3 gap-8">
                {otherPosts.map((related, index) => (
                  <AnimatedSection key={related.slug} delay={index * 100}>
                    <Link
                      href={`/blog/${related.slug}`}
                      className="group block bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
                    >
                      <div className="relative h-36 overflow-hidden">
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                          style={{ backgroundImage: `url(${related.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge variant="cyan" className="absolute top-3 left-3">{related.category}</Badge>
                      </div>
                      <div className="p-5">
                        <h3 className="text-sm font-semibold font-[var(--font-syne)] text-slate-900 line-clamp-2 group-hover:text-cyan-600 transition-colors mb-2">
                          {related.title}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                          <span>{related.author}</span>
                          <span>·</span>
                          <span>{related.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

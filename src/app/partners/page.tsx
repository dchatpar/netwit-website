import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Handshake, TrendingUp, Users, Settings, BarChart3, CheckCircle2, Mail, Globe, Star } from "lucide-react";

const partnerTypes = [
  {
    icon: <Users className="w-6 h-6" />,
    title: "Referral Partners",
    description: "Earn commissions for every client you refer. Ideal for agencies, consultants, and advisors who serve SMB clients.",
    commission: "20% recurring",
    color: "blue",
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Technology Partners",
    description: "Integrate your platform with Netwit and co-sell to enterprise customers. Expand your value proposition.",
    commission: "Revenue share",
    color: "purple",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Resell Partners",
    description: "White-label or bundle Netwit services with your offerings. Full margin control and pricing flexibility.",
    commission: "Partner pricing",
    color: "teal",
  },
];

const benefits = [
  { icon: <TrendingUp className="w-5 h-5" />, text: "20% recurring commission for life" },
  { icon: <CheckCircle2 className="w-5 h-5" />, text: "Dedicated partner manager" },
  { icon: <Star className="w-5 h-5" />, text: "Priority support and resources" },
  { icon: <Globe className="w-5 h-5" />, text: "Co-marketing opportunities" },
];

const process = [
  { step: 1, title: "Apply", description: "Fill out the partner application form" },
  { step: 2, title: "Review", description: "Our team reviews your application within 48 hours" },
  { step: 3, title: "Onboard", description: "Get access to partner portal and resources" },
  { step: 4, title: "Earn", description: "Start referring clients and earning commissions" },
];

const testimonials = [
  {
    quote: "Netwit has become our go-to automation platform. Our clients see results in weeks, not months.",
    author: "Sarah Chen",
    role: "Founder",
    company: "GrowthLab Agency",
  },
  {
    quote: "The integration was seamless and the commission structure is the best in the industry.",
    author: "Marcus Johnson",
    role: "CEO",
    company: "TechStack Solutions",
  },
];

export default function PartnersPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Partner Program</Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Grow Together with
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Netwit
                </span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                Join our partner ecosystem and help businesses transform with AI automation. Earn competitive commissions while delivering real results to your clients.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#apply">
                  <Button size="lg">
                    Apply to Partner
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Talk to Sales
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Partner Types */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Partner Types</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Find Your Path
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-8">
              {partnerTypes.map((type, index) => (
                <AnimatedSection key={type.title} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 h-full flex flex-col">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                      type.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      type.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                      'bg-teal-100 text-teal-600'
                    }`}>
                      {type.icon}
                    </div>
                    <h3 className="text-xl font-bold font-[var(--font-syne)] text-slate-900 mb-3">
                      {type.title}
                    </h3>
                    <p className="text-slate-600 mb-6 flex-grow">
                      {type.description}
                    </p>
                    <div className="pt-6 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-teal-600" />
                        <span className="text-sm font-semibold text-slate-900">{type.commission}</span>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Why Partner</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  Partner Benefits
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <AnimatedSection key={benefit.text} delay={index * 100}>
                  <div className="flex items-center gap-4 p-6 bg-white border border-slate-200 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <div className="text-teal-600">{benefit.icon}</div>
                    </div>
                    <p className="font-medium text-slate-900">
                      {benefit.text}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="relative py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Process</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  How to Get Started
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <AnimatedSection key={item.step} delay={index * 100}>
                  <div className="relative text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-white">{item.step}</span>
                    </div>
                    <h3 className="text-lg font-bold font-[var(--font-syne)] text-slate-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {item.description}
                    </p>
                    {index < process.length - 1 && (
                      <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-slate-200" />
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="relative py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-12">
                <SectionLabel className="justify-center mb-4">Testimonials</SectionLabel>
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] text-slate-900">
                  What Partners Say
                </h2>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <AnimatedSection key={testimonial.author} delay={index * 100}>
                  <div className="bg-white border border-slate-200 rounded-2xl p-8">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-lg text-slate-700 mb-6 italic">
                      &quot;{testimonial.quote}&quot;
                    </p>
                    <div>
                      <p className="font-semibold text-slate-900">{testimonial.author}</p>
                      <p className="text-sm text-slate-600">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA / Application */}
        <section id="apply" className="relative py-16 bg-gradient-to-r from-blue-600 to-cyan-500">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="text-white">
                <Handshake className="w-16 h-16 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-syne)] mb-4">
                  Ready to Partner with Netwit?
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                  Apply today and our partner team will get back to you within 48 hours with next steps.
                </p>
                <a href="mailto:partners@netwit.ca?subject=Partner Application">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90">
                    <Mail className="mr-2 w-5 h-5" />
                    Apply Now
                  </Button>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

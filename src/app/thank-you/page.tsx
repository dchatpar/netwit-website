import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, ArrowRight, ClipboardList, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    icon: <ClipboardList className="w-6 h-6 text-blue-600" />,
    title: "We Review Your Submission",
    description: "Our team reviews your form within 2 hours during business hours to understand your automation needs.",
    timing: "Within 2 hours",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-cyan-600" />,
    title: "Discovery Call Scheduled",
    description: "We reach out to schedule a 30-minute AI audit call — either by email confirmation or a calendar invite.",
    timing: "Within 1 business day",
  },
  {
    icon: <Lightbulb className="w-6 h-6 text-cyan-600" />,
    title: "AI Audit & Opportunity Map",
    description: "During the call, we map your current processes and identify the highest-ROI automation opportunities.",
    timing: "30-minute call",
  },
  {
    icon: <Rocket className="w-6 h-6 text-teal-600" />,
    title: "Custom Proposal Delivered",
    description: "You receive a detailed proposal with workflow designs, timelines, and transparent pricing.",
    timing: "Within 48 hours",
  },
];

export default function ThankYouPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-[80vh] flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <AnimatedSection className="text-center mb-16">
            <div className="w-20 h-20 rounded-full bg-[rgba(0,255,209,0.1)] border border-[rgba(0,255,209,0.3)] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-teal-600" />
            </div>
            <Badge variant="cyan" className="mb-4">Submission Received</Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
              Thank You!
            </h1>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Your submission has been received. Our team will review your information and
              reach out within 1 business day to schedule your AI audit.
            </p>
          </AnimatedSection>

          {/* Next Steps Timeline */}
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-2 text-center">
                What Happens Next
              </h2>
              <p className="text-slate-600 text-center mb-10">
                Here&apos;s exactly what to expect from submission to proposal.
              </p>

              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500" />

                <div className="space-y-8">
                  {steps.map((step, index) => (
                    <AnimatedSection key={step.title} delay={index * 150}>
                      <div className="relative flex gap-6">
                        {/* Icon */}
                        <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center flex-shrink-0 shadow-sm">
                          {step.icon}
                        </div>
                        {/* Content */}
                        <div className="flex-1 pt-2 pb-2">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="text-lg font-semibold font-[var(--font-syne)] text-slate-900">
                              {step.title}
                            </h3>
                            <Badge variant="blue" className="text-xs">{step.timing}</Badge>
                          </div>
                          <p className="text-slate-600 text-sm">{step.description}</p>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="outline" size="lg">
                <ArrowRight className="mr-2 w-4 h-4" />
                Return Home
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg">
                Submit Another Request
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { ArrowRight, GraduationCap, BookOpen, Bell, Users, Calendar, MessageSquare, CheckCircle2 } from "lucide-react";

const workflows = [
  { name: "Enrollment Follow-Up", description: "AI-powered outreach to prospective students with personalized program information and application guidance", icon: GraduationCap },
  { name: "Course Reminders", description: "Automated reminders for assignment deadlines, exam schedules, and registration periods", icon: Calendar },
  { name: "Student Support", description: "AI-powered responses to course questions, administrative inquiries, and technical support requests", icon: MessageSquare },
  { name: "Alumni Engagement", description: "Automated alumni communications for events, donations, networking, and career services", icon: Users },
  { name: "Attendance Outreach", description: "Proactive alerts to students showing early attendance patterns and at-risk indicators", icon: Bell },
  { name: "Resource Recommendations", description: "AI-driven course materials, study resources, and tutoring recommendations based on performance", icon: BookOpen },
];

const results = [
  { metric: "41%", label: "Increase in enrollment yield" },
  { metric: "3.2×", label: "More student engagement" },
  { metric: "68%", label: "Reduction in support tickets" },
  { metric: "89%", label: "Attendance improvement" },
];

const faqs = [
  {
    question: "Which student information systems do you integrate with?",
    answer: "We integrate with major SIS platforms including Banner, PeopleSoft, Canvas, Blackboard, Moodle, and Salesforce Education Cloud. Our integration handles student records, course enrollments, grades, and attendance data.",
  },
  {
    question: "How does the AI handle FERPA compliance?",
    answer: "All student data is handled in strict compliance with FERPA regulations. We implement data minimization — only the information needed for each automation is accessed. All data is encrypted and we maintain comprehensive audit logs for compliance reporting.",
  },
  {
    question: "Can the AI identify at-risk students?",
    answer: "Yes. The AI analyzes attendance patterns, assignment submission rates, and grade trajectories to identify students who may be struggling. It can trigger proactive outreach with tutoring resources, academic advising referrals, or wellness checks based on configurable thresholds.",
  },
  {
    question: "How does enrollment automation work for different programs?",
    answer: "Each program has its own qualification criteria and communication sequences. The AI collects prospect information, matches them to appropriate programs, and delivers personalized enrollment communications with application deadline reminders and required document checklists.",
  },
];

export default function EducationPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <Badge variant="cyan" className="mb-4">INDUSTRY</Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-syne)] text-slate-900 mb-6 leading-tight">
                    Every Student.
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                      Every Term.
                    </span>
                    <br />
                    On Track.
                  </h1>
                  <p className="text-lg text-slate-600 mb-8">
                    AI agents that handle enrollment follow-up, student support, attendance monitoring, and alumni engagement —
                    so your administrative team focuses on education, not endless outreach. Institutions using our automation
                    see 41% higher enrollment yield and 68% fewer support tickets.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg">
                        Book Institution Assessment
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                    <Link href="/case-studies">
                      <Button variant="outline" size="lg">
                        See Case Studies
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-xl" />
                  <div className="relative bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <GraduationCap className="w-8 h-8 text-blue-600" />
                      <span className="font-semibold font-[var(--font-syne)] text-slate-900">Student Success</span>
                    </div>
                    <div className="space-y-4">
                      <div className="p-4 bg-[rgba(0,87,255,0.1)] border border-[rgba(0,87,255,0.3)] rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-900">Active Students</span>
                          <span className="text-2xl font-bold text-blue-600 font-[var(--font-syne)]">1,247</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full w-[89%] bg-[#0057FF] rounded-full" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-teal-600 font-[var(--font-syne)]">12</p>
                          <p className="text-xs text-slate-600">At-Risk Flagged</p>
                        </div>
                        <div className="p-4 bg-slate-100 rounded-xl">
                          <p className="text-2xl font-bold text-cyan-600 font-[var(--font-syne)]">94%</p>
                          <p className="text-xs text-slate-600">Attendance Rate</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-100 rounded-xl">
                        <p className="text-sm text-slate-600 mb-1">Alert</p>
                        <p className="text-lg font-semibold text-slate-900">Registration closes in 5 days — 23 pending</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Workflows */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Workflows</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Automation Across the Student Lifecycle
                </h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  From prospective student to alumnus, our AI agents handle the communications
                  and interventions that keep students enrolled and successful.
                </p>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflows.map((workflow, index) => (
                <AnimatedSection key={workflow.name} delay={index * 75}>
                  <div className="p-6 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl hover:border-[rgba(0,87,255,0.4)] transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-[rgba(0,87,255,0.1)] flex items-center justify-center mb-4">
                      <workflow.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold font-[var(--font-syne)] text-slate-900 mb-2">{workflow.name}</h3>
                    <p className="text-sm text-slate-600">{workflow.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="relative py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">Results</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Institutional Impact Within 90 Days
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid md:grid-cols-4 gap-6">
              {results.map((result, index) => (
                <AnimatedSection key={result.label} delay={index * 100}>
                  <div className="text-center p-8 bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-3xl">
                    <p className="text-5xl font-bold text-blue-600 font-[var(--font-syne)] mb-2">
                      {result.metric}
                    </p>
                    <p className="text-slate-600">{result.label}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <SectionLabel className="justify-center mb-4">FAQ</SectionLabel>
                <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                  Common Questions
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="bg-[rgba(255,255,255,0.035)] border border-white/[0.07] rounded-2xl px-6"
                  >
                    <AccordionTrigger className="text-left text-slate-900 hover:text-cyan-600 transition-colors py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                How Many At-Risk Students Are You Missing?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Book a free education automation assessment and see exactly where AI can
                improve enrollment, reduce dropout rates, and free up your staff.
              </p>
              <Link href="/contact">
                <Button size="lg">
                  Book Institution Assessment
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

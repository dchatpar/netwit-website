import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, AlertTriangle, Mail } from "lucide-react";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="blue" className="mb-4">Legal</Badge>
              <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-6">
                Terms of Service
              </h1>
              <p className="text-lg text-slate-600">
                Last updated: January 15, 2025
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Content */}
        <section className="relative py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="prose prose-slate max-w-none">
                <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 space-y-12">
                  {/* Important Notice */}
                  <div className="p-6 bg-amber-50 border border-amber-200 rounded-2xl">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">Please Read Carefully</p>
                        <p className="text-sm text-slate-600 mt-1">
                          By accessing or using Netwit&apos;s services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Sections */}
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">1. Acceptance of Terms</h2>
                      <p className="text-slate-600 mb-4">
                        By accessing and using Netwit&apos;s website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">2. Description of Services</h2>
                      <p className="text-slate-600 mb-4">
                        Netwit provides AI-powered automation services, including but not limited to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Multi-agent workflow design and deployment</li>
                        <li>Lead generation and qualification</li>
                        <li>Marketing automation across multiple channels</li>
                        <li>CRM integration and automation</li>
                        <li>Conversational AI solutions</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">3. Account Registration</h2>
                      <p className="text-slate-600 mb-4">
                        To access certain services, you may need to register for an account. You agree to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Provide accurate, current, and complete information</li>
                        <li>Maintain and update your information to keep it accurate</li>
                        <li>Maintain the security of your account credentials</li>
                        <li>Notify us immediately of any unauthorized access</li>
                        <li>Accept responsibility for all activities under your account</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">4. Acceptable Use</h2>
                      <p className="text-slate-600 mb-4">
                        You agree not to use our services to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Violate any applicable laws or regulations</li>
                        <li>Infringe on intellectual property rights</li>
                        <li>Distribute malware or harmful code</li>
                        <li>Attempt to gain unauthorized access to our systems</li>
                        <li>Harass, abuse, or harm other users</li>
                        <li>Send spam or unsolicited communications</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">5. Service Levels</h2>
                      <p className="text-slate-600 mb-4">
                        We strive to maintain high availability and performance. Our service commitments include:
                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-xl">
                          <p className="font-semibold text-slate-900 text-sm mb-1">Uptime Guarantee</p>
                          <p className="text-sm text-slate-600">99.9% availability for Enterprise plans</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                          <p className="font-semibold text-slate-900 text-sm mb-1">Response Time</p>
                          <p className="text-sm text-slate-600">4-hour response for Growth plans</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                          <p className="font-semibold text-slate-900 text-sm mb-1">Support Hours</p>
                          <p className="text-sm text-slate-600">24/7 for Enterprise customers</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl">
                          <p className="font-semibold text-slate-900 text-sm mb-1">SLA Credits</p>
                          <p className="text-sm text-slate-600">Credits for missed commitments</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">6. Payment Terms</h2>
                      <p className="text-slate-600 mb-4">
                        Payment terms for our services are as follows:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Fees are billed monthly or annually in advance</li>
                        <li>All fees are non-refundable except as required by law</li>
                        <li>Late payments may result in service suspension after 14 days</li>
                        <li>Price changes will be communicated 30 days in advance</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">7. Intellectual Property</h2>
                      <p className="text-slate-600 mb-4">
                        Ownership of work product:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>You retain ownership of your data and content</li>
                        <li>We retain ownership of our technology and pre-existing IP</li>
                        <li>Deliverables created specifically for you become your property upon full payment</li>
                        <li>We may use anonymized data for improvement purposes</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">8. Confidentiality</h2>
                      <p className="text-slate-600">
                        Both parties agree to maintain the confidentiality of any proprietary information shared during the engagement. This obligation survives the termination of our agreement. Confidential information does not include information that is publicly available, independently developed, or rightfully obtained from third parties.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">9. Limitation of Liability</h2>
                      <p className="text-slate-600 mb-4">
                        To the maximum extent permitted by law:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Our liability is limited to fees paid in the 12 months prior to the claim</li>
                        <li>We are not liable for indirect, incidental, or consequential damages</li>
                        <li>We are not liable for lost profits, lost data, or business interruption</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">10. Termination</h2>
                      <p className="text-slate-600 mb-4">
                        Either party may terminate this agreement:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>With 30 days written notice for any reason</li>
                        <li>Immediately if the other party breaches material terms</li>
                        <li>Immediately if the other party becomes insolvent</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">11. Indemnification</h2>
                      <p className="text-slate-600">
                        You agree to indemnify and hold harmless Netwit, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our services, your violation of these terms, or your violation of any rights of a third party.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">12. Governing Law</h2>
                      <p className="text-slate-600">
                        These terms shall be governed by and construed in accordance with the laws of British Columbia, Canada, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of British Columbia.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">13. Changes to Terms</h2>
                      <p className="text-slate-600">
                        We reserve the right to modify these terms at any time. We will provide notice of material changes via email or posting on our website. Continued use of our services after such changes constitutes acceptance of the modified terms.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">14. Contact Information</h2>
                      <p className="text-slate-600 mb-4">
                        If you have any questions about these Terms of Service, please contact us:
                      </p>
                      <div className="p-6 bg-slate-50 rounded-xl space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-blue-600" />
                          <a href="mailto:legal@netwit.ca" className="text-slate-900 hover:text-blue-600 transition-colors">
                            legal@netwit.ca
                          </a>
                        </div>
                        <p className="text-sm text-slate-600">
                          Netwit Inc.<br />
                          2628 Granville St<br />
                          Vancouver, BC V6H 3H3<br />
                          Canada
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* CTA */}
            <AnimatedSection delay={200}>
              <div className="mt-12 text-center">
                <p className="text-slate-600 mb-6">Questions about our terms?</p>
                <Link href="/contact">
                  <Button>
                    Contact Us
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

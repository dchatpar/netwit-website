import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Shield, Lock, Eye, FileText, Users, Mail } from "lucide-react";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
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
                  {/* Quick Summary */}
                  <div className="grid md:grid-cols-3 gap-6 p-6 bg-slate-50 rounded-2xl">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <Shield className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">Data Protection</p>
                        <p className="text-sm text-slate-600">Your data is encrypted and protected</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0">
                        <Lock className="w-5 h-5 text-teal-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">No Selling</p>
                        <p className="text-sm text-slate-600">We never sell your personal data</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0">
                        <Eye className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">Full Control</p>
                        <p className="text-sm text-slate-600">Request deletion anytime</p>
                      </div>
                    </div>
                  </div>

                  {/* Sections */}
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">1. Information We Collect</h2>
                      <p className="text-slate-600 mb-4">
                        We collect information you provide directly to us, including:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Contact information (name, email address, phone number)</li>
                        <li>Company information (business name, industry, team size)</li>
                        <li>Communication preferences</li>
                        <li>Data you submit through forms or communications</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">2. How We Use Your Information</h2>
                      <p className="text-slate-600 mb-4">
                        We use the information we collect to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Provide, maintain, and improve our services</li>
                        <li>Process transactions and send related information</li>
                        <li>Send technical notices, updates, and support messages</li>
                        <li>Respond to your comments, questions, and requests</li>
                        <li>Monitor and analyze trends, usage, and activities</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">3. Information Sharing</h2>
                      <p className="text-slate-600 mb-4">
                        We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>With your explicit consent</li>
                        <li>To comply with legal obligations</li>
                        <li>To protect our rights, privacy, safety, or property</li>
                        <li>In connection with a merger, acquisition, or sale of assets</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">4. Data Security</h2>
                      <p className="text-slate-600">
                        We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption in transit and at rest, access controls, and regular security assessments.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">5. Cookies and Tracking</h2>
                      <p className="text-slate-600 mb-4">
                        We use cookies and similar tracking technologies to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Remember your preferences and settings</li>
                        <li>Understand how you use our website</li>
                        <li>Deliver personalized content</li>
                        <li>Improve our services</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">6. Your Rights</h2>
                      <p className="text-slate-600 mb-4">
                        Depending on your location, you may have the right to:
                      </p>
                      <ul className="list-disc list-inside text-slate-600 space-y-2 ml-4">
                        <li>Access your personal information</li>
                        <li>Correct inaccurate information</li>
                        <li>Delete your personal information</li>
                        <li>Object to processing of your information</li>
                        <li>Data portability</li>
                        <li>Withdraw consent</li>
                      </ul>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">7. Data Retention</h2>
                      <p className="text-slate-600">
                        We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law. When information is no longer needed, we securely delete or anonymize it.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">8. International Transfers</h2>
                      <p className="text-slate-600">
                        Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place for such transfers in compliance with applicable data protection laws.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">9. Children&apos;s Privacy</h2>
                      <p className="text-slate-600">
                        Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">10. Changes to This Policy</h2>
                      <p className="text-slate-600">
                        We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date. We encourage you to review this policy periodically.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">11. Contact Us</h2>
                      <p className="text-slate-600 mb-4">
                        If you have any questions about this Privacy Policy or our data practices, please contact us:
                      </p>
                      <div className="p-6 bg-slate-50 rounded-xl space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-blue-600" />
                          <a href="mailto:privacy@netwit.ca" className="text-slate-900 hover:text-blue-600 transition-colors">
                            privacy@netwit.ca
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
                <p className="text-slate-600 mb-6">Have questions about our privacy practices?</p>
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

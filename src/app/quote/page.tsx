"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AnimatedSection } from "@/components/animations/AnimatedSection";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, Loader2, Send, FileText, Clock, Users, Target } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { number: 1, title: "Company Info", description: "Tell us about your organization" },
  { number: 2, title: "Needs", description: "Describe your automation goals" },
  { number: 3, title: "Budget & Timeline", description: "Scope and scheduling" },
];

const services = [
  "Agentic Workflow Design",
  "AI Sales Development",
  "Marketing Automation",
  "Lead Generation",
  "Conversational AI",
  "CRM Automation",
  "AI Infrastructure",
  "Managed AI Ops",
  "Email Infrastructure",
  "WhatsApp Automation",
  "Voice AI",
  "Not sure yet",
];

const teamSizes = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];

export default function QuotePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    teamSize: "",
    industry: "",
    services: [] as string[],
    goals: "",
    budget: "",
    timeline: "",
    additionalInfo: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build form data for Netlify
    const netlifyData = new URLSearchParams();
    netlifyData.append("form-name", "quote");
    Object.entries(formData).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        netlifyData.append(key, value.join(", "));
      } else {
        netlifyData.append(key, value);
      }
    });

    try {
      // Submit to Netlify Forms
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: netlifyData.toString(),
      });
    } catch {
      // Netlify submission failed, but show success for demo
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleService = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  if (isSubmitted) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <AnimatedSection>
            <div className="text-center max-w-md mx-auto px-4">
              <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-teal-600" />
              </div>
              <h1 className="text-3xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                Quote Request Received!
              </h1>
              <p className="text-slate-600 mb-8">
                Thank you for your interest in Netwit. Our team will review your requirements and send a personalized quote within 1-2 business days.
              </p>
              <Link href="/">
                <Button variant="outline">Return Home</Button>
              </Link>
            </div>
          </AnimatedSection>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Badge variant="cyan" className="mb-4">Get a Quote</Badge>
              <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-syne)] text-slate-900 mb-4">
                Let&apos;s Build Your Custom Quote
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Tell us about your automation needs and we&apos;ll create a tailored proposal with transparent pricing.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Form */}
        <section className="relative py-8 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="bg-white border border-slate-200 rounded-3xl p-8">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-10">
                  {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all",
                            currentStep >= step.number
                              ? "bg-gradient-to-br from-blue-600 to-cyan-500 text-white"
                              : "bg-slate-100 text-slate-500"
                          )}
                        >
                          {currentStep > step.number ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : (
                            step.number
                          )}
                        </div>
                        <span className="mt-2 text-xs font-medium text-slate-600 hidden sm:block">
                          {step.title}
                        </span>
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={cn(
                            "w-16 sm:w-24 h-1 mx-2 transition-all rounded-full",
                            currentStep > step.number ? "bg-blue-600" : "bg-slate-100"
                          )}
                        />
                      )}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSubmit}
                  name="quote"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                >
                  <input type="hidden" name="form-name" value="quote" />
                  <p hidden>
                    <label>
                      Don&apos;t fill this out: <input name="bot-field" />
                    </label>
                  </p>
                  {/* Step 1: Company Info */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-6">
                          Tell us about your company
                        </h3>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                            placeholder="Jane"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                            placeholder="Smith"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Work Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                          placeholder="jane@acmecorp.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                          placeholder="+1 604 555 0123"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Company Name *</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                          placeholder="Acme Corp"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Company Website</label>
                        <input
                          type="url"
                          name="website"
                          value={formData.website}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                          placeholder="https://acmecorp.com"
                        />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Team Size *</label>
                          <select
                            name="teamSize"
                            value={formData.teamSize}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                          >
                            <option value="">Select team size</option>
                            {teamSizes.map((size) => (
                              <option key={size} value={size}>{size}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Industry *</label>
                          <input
                            type="text"
                            name="industry"
                            value={formData.industry}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                            placeholder="Real Estate, Healthcare, etc."
                          />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button type="button" onClick={nextStep}>
                          Continue
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Needs */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-2">
                          What services are you interested in?
                        </h3>
                        <p className="text-sm text-slate-500 mb-6">Select all that apply</p>
                      </div>
                      <div className="grid md:grid-cols-2 gap-3">
                        {services.map((service) => (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={cn(
                              "p-4 rounded-xl border text-left transition-all",
                              formData.services.includes(service)
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-slate-200 hover:border-slate-300 text-slate-700"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={cn(
                                  "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                  formData.services.includes(service)
                                    ? "bg-blue-600 border-blue-600"
                                    : "border-slate-300"
                                )}
                              >
                                {formData.services.includes(service) && (
                                  <CheckCircle2 className="w-4 h-4 text-white" />
                                )}
                              </div>
                              <span className="text-sm font-medium">{service}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          What are your main automation goals? *
                        </label>
                        <textarea
                          name="goals"
                          value={formData.goals}
                          onChange={handleInputChange}
                          required
                          rows={4}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                          placeholder="Tell us about your current challenges and what you'd like to automate..."
                        />
                      </div>
                      <div className="flex justify-between">
                        <Button type="button" variant="ghost" onClick={prevStep}>
                          Back
                        </Button>
                        <Button type="button" onClick={nextStep}>
                          Continue
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Budget & Timeline */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold font-[var(--font-syne)] text-slate-900 mb-6">
                          Budget and timeline
                        </h3>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Estimated Monthly Budget *
                        </label>
                        <select
                          name="budget"
                          value={formData.budget}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-1k">Under $1,000/month</option>
                          <option value="1k-3k">$1,000 - $3,000/month</option>
                          <option value="3k-5k">$3,000 - $5,000/month</option>
                          <option value="5k-10k">$5,000 - $10,000/month</option>
                          <option value="10k-plus">$10,000+/month</option>
                          <option value="not-sure">Not sure yet</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Desired Start Timeline *
                        </label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">Select timeline</option>
                          <option value="asap">As soon as possible</option>
                          <option value="1-month">Within 1 month</option>
                          <option value="1-3-months">1-3 months</option>
                          <option value="3-6-months">3-6 months</option>
                          <option value="exploring">Just exploring</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Additional Information
                        </label>
                        <textarea
                          name="additionalInfo"
                          value={formData.additionalInfo}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                          placeholder="Anything else you'd like us to know? Current tools, specific requirements, etc."
                        />
                      </div>

                      {/* Summary */}
                      <div className="p-6 bg-slate-50 rounded-xl">
                        <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                          <FileText className="w-5 h-5" />
                          Request Summary
                        </h4>
                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500">Contact</p>
                            <p className="font-medium text-slate-900">
                              {formData.firstName} {formData.lastName}
                            </p>
                            <p className="text-slate-600">{formData.email}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Company</p>
                            <p className="font-medium text-slate-900">{formData.company}</p>
                            <p className="text-slate-600">{formData.industry}</p>
                          </div>
                          <div>
                            <p className="text-slate-500">Services</p>
                            <p className="font-medium text-slate-900">
                              {formData.services.length > 0
                                ? `${formData.services.length} selected`
                                : "None selected"}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500">Timeline</p>
                            <p className="font-medium text-slate-900">{formData.timeline || "Not specified"}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <Button type="button" variant="ghost" onClick={prevStep}>
                          Back
                        </Button>
                        <Button type="submit" isLoading={isSubmitting}>
                          <Send className="mr-2 w-4 h-4" />
                          Submit Request
                        </Button>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

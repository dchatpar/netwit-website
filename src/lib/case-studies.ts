export interface CaseStudy {
  slug: string;
  industry: string;
  client: string;
  location: string;
  title: string;
  description: string;
  metric1: string;
  metric1Label: string;
  metric2: string;
  metric2Label: string;
  metric3: string;
  metric3Label: string;
  image: string;
  services: string[];
  challenge: string;
  solution: string;
  results: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  comingSoon?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "real-estate-brokerage",
    industry: "Real Estate",
    client: "Meridian Realty Group",
    location: "Vancouver, BC",
    title: "340% Increase in Qualified Leads",
    description:
      "Automated lead capture, qualification, and nurturing workflows transformed the sales pipeline for this 50-agent brokerage.",
    metric1: "340%",
    metric1Label: "Lead Increase",
    metric2: "67%",
    metric2Label: "Faster Response",
    metric3: "2.4×",
    metric3Label: "More Deals",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80",
    services: ["Lead Generation AI", "AI Sales Development", "CRM Automation"],
    challenge:
      "Meridian's 50 agents spent 60% of their time on manual lead follow-up, losing deals to competitors who responded faster. Their CRM was a graveyard of stale contacts with no automated nurturing.",
    solution:
      "We deployed AI agents that automatically captured leads from every channel, scored them against their ICP, and triggered personalized outreach sequences. The system enriched every contact with firmographic data before routing to the right agent.",
    results:
      "Within 90 days, qualified leads increased 340%. Agent response time dropped from 4 hours to 25 minutes. The CRM became a living pipeline instead of a contact graveyard.",
    testimonial: {
      quote:
        "Our agents used to spend half their day on admin. Now they close deals. Netwit turned our pipeline from a wish list into a revenue engine.",
      author: "Jennifer Walsh",
      role: "Broker Owner, Meridian Realty Group",
    },
  },
  {
    slug: "healthcare-clinic",
    industry: "Healthcare",
    client: "HealthFirst Medical Clinic",
    location: "Surrey, BC",
    title: "91% Reduction in No-Show Rates",
    description:
      "AI appointment reminders and patient follow-up automation dramatically reduced missed appointments and improved operational efficiency.",
    metric1: "91%",
    metric1Label: "No-Show Reduction",
    metric2: "40hrs",
    metric2Label: "Admin Saved/Week",
    metric3: "88%",
    metric3Label: "Patient Satisfaction",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&q=80",
    services: ["Conversational AI", "CRM Automation", "Managed AI Ops"],
    challenge:
      "HealthFirst was losing $180,000 annually to no-shows. Their front desk spent 6+ hours daily on reminder calls, yet patients still forgot appointments. Follow-up after procedures was inconsistent.",
    solution:
      "We built an AI-powered patient engagement system with automated multi-channel reminders (SMS, email, voice), intelligent rescheduling, and post-visit follow-up workflows that triggered automatically from the practice management system.",
    results:
      "No-show rates dropped 91% in the first three months. Front desk staff recovered 40+ hours per week previously spent on reminder calls. Patient satisfaction scores rose to 88% as communication improved.",
    testimonial: {
      quote:
        "Our no-show rate was destroying our schedule efficiency. Netwit's AI handles all the reminders and follow-ups now — our team focuses on patient care, not phone tag.",
      author: "Dr. Amara Okonkwo",
      role: "Medical Director, HealthFirst Medical Clinic",
    },
  },
  {
    slug: "immigration-law",
    industry: "Legal & Immigration",
    client: "Apex Immigration Services",
    location: "Toronto, ON",
    title: "3× Faster Case Processing",
    description:
      "Automated client intake, document collection, and status updates accelerated case processing while improving client communication.",
    metric1: "3×",
    metric1Label: "Faster Processing",
    metric2: "88%",
    metric2Label: "Client Satisfaction",
    metric3: "95%",
    metric3Label: "Retention",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
    services: ["Conversational AI", "Agentic Workflow Design", "Managed AI Ops"],
    challenge:
      "Apex's lawyers were buried in administrative work — chasing documents, answering status queries, and manually tracking deadlines. Clients felt left in the dark, leading to anxiety and high question volumes.",
    solution:
      "We deployed a client-facing AI agent that guided applicants through document collection, automatically checked completeness, sent deadline reminders, and provided instant answers to common questions. A lawyer-facing dashboard surfaced case status at a glance.",
    results:
      "Case processing speed tripled. Clients received automated status updates without calling the office. Lawyer time per case dropped 65%, while client satisfaction rose to 88% and retention to 95%.",
    testimonial: {
      quote:
        "Clients used to call weekly asking for updates. Now they get automatic notifications and can check status anytime. Our lawyers finally have time to practice law, not manage anxiety.",
      author: "Marcus Chen",
      role: "Managing Partner, Apex Immigration Services",
    },
  },
  {
    slug: "summit-wealth-advisors",
    industry: "Financial Services",
    client: "Summit Wealth Advisors",
    location: "Calgary, AB",
    title: "60% Reduction in Client Onboarding Time",
    description:
      "Automated document collection and compliance verification streamlined the client onboarding process.",
    metric1: "60%",
    metric1Label: "Faster Onboarding",
    metric2: "85%",
    metric2Label: "Error Reduction",
    metric3: "4hrs",
    metric3Label: "Saved/Client",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    services: ["Agentic Workflow Design", "AI Infrastructure"],
    comingSoon: true,
    challenge: "",
    solution: "",
    results: "",
  },
  {
    slug: "urban-home-collective",
    industry: "eCommerce",
    client: "Urban Home Collective",
    location: "Vancouver, BC",
    title: "2.8× Increase in Repeat Purchases",
    description:
      "AI-powered personalized follow-up campaigns and abandoned cart recovery drove significant revenue growth.",
    metric1: "2.8×",
    metric1Label: "Repeat Purchases",
    metric2: "45%",
    metric2Label: "Cart Recovery",
    metric3: "380%",
    metric3Label: "Email ROI",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    services: ["Marketing Automation", "Lead Generation AI", "Conversational AI"],
    comingSoon: true,
    challenge: "",
    solution: "",
    results: "",
  },
  {
    slug: "pacific-freight-solutions",
    industry: "Logistics",
    client: "Pacific Freight Solutions",
    location: "Port Vancouver, BC",
    title: "Real-Time Shipment Tracking & Updates",
    description:
      "Automated customer communication and proactive issue resolution improved client satisfaction scores.",
    metric1: "98%",
    metric1Label: "On-Time Delivery",
    metric2: "75%",
    metric2Label: "Fewer Inquiries",
    metric3: "4.8/5",
    metric3Label: "Satisfaction",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80",
    services: ["AI Infrastructure", "Conversational AI", "Managed AI Ops"],
    comingSoon: true,
    challenge: "",
    solution: "",
    results: "",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getPublishedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => !cs.comingSoon);
}

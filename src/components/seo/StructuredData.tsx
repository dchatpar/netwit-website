"use client";

interface OrganizationSchema {
  name: string;
  description: string;
  url: string;
  logo: string;
  email: string;
  phone: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  sameAs: string[];
  foundingDate: string;
  numberOfEmployees: string;
}

interface WebSiteSchema {
  name: string;
  url: string;
  description: string;
  publisher: string;
}

interface ServiceSchema {
  name: string;
  description: string;
  provider: string;
  url: string;
  areaServed: string;
  hasOfferCatalog?: {
    name: string;
    itemListElement: Array<{
      type: string;
      name: string;
      url: string;
      description: string;
    }>;
  };
}

const organization: OrganizationSchema = {
  name: "Netwit",
  description:
    "Netwit builds intelligent multi-agent automation systems that run your sales, marketing, and operations autonomously. Agentic AI automation for businesses that want to scale.",
  url: "https://netwit.ca",
  logo: "https://netwit.ca/icon.svg",
  email: "sales@netwit.ca",
  phone: "+1-604-722-9996",
  address: {
    streetAddress: "2628 Granville St",
    addressLocality: "Vancouver",
    addressRegion: "BC",
    postalCode: "V6H 3H3",
    addressCountry: "CA",
  },
  sameAs: [
    "https://www.linkedin.com/company/netwit",
    "https://twitter.com/netwit",
    "https://www.facebook.com/netwit",
  ],
  foundingDate: "2014",
  numberOfEmployees: "11-50",
};

const website: WebSiteSchema = {
  name: "Netwit",
  url: "https://netwit.ca",
  description:
    "Agentic AI Automation for businesses that want to scale autonomously. Your operations. Our agents. Perfect sync.",
  publisher: "Netwit",
};

const services: ServiceSchema[] = [
  {
    name: "Agentic Workflow Design",
    description:
      "Design end-to-end multi-agent systems where agents think, decide, and execute autonomously.",
    provider: "Netwit",
    url: "https://netwit.ca/services/agentic-workflow-design",
    areaServed: "Worldwide",
  },
  {
    name: "AI Sales Development",
    description:
      "AI SDR agents that prospect, qualify, and follow up 24/7 without human intervention.",
    provider: "Netwit",
    url: "https://netwit.ca/services/ai-sales-development",
    areaServed: "Worldwide",
  },
  {
    name: "Marketing Automation",
    description:
      "Orchestrate campaigns across email, WhatsApp, and SMS with adaptive personalization.",
    provider: "Netwit",
    url: "https://netwit.ca/services/marketing-automation",
    areaServed: "Worldwide",
  },
  {
    name: "Lead Generation AI",
    description:
      "Deliver qualified, enriched leads straight to your inbox with ICP scoring.",
    provider: "Netwit",
    url: "https://netwit.ca/services/lead-generation",
    areaServed: "Worldwide",
  },
  {
    name: "Conversational AI",
    description:
      "Build intelligent chatbots that qualify leads, book appointments, and answer complex questions.",
    provider: "Netwit",
    url: "https://netwit.ca/services/conversational-ai",
    areaServed: "Worldwide",
  },
  {
    name: "CRM Automation",
    description:
      "Auto CRM updates — zero manual entry. Keep your CRM perfect automatically.",
    provider: "Netwit",
    url: "https://netwit.ca/services/crm-automation",
    areaServed: "Worldwide",
  },
  {
    name: "AI Infrastructure",
    description:
      "API integrations and data pipelines. Connect and orchestrate your entire tech stack.",
    provider: "Netwit",
    url: "https://netwit.ca/services/ai-infrastructure",
    areaServed: "Worldwide",
  },
  {
    name: "Managed AI Ops",
    description:
      "24/7 monitoring and optimization. We don't just build and disappear.",
    provider: "Netwit",
    url: "https://netwit.ca/services/managed-ai-ops",
    areaServed: "Worldwide",
  },
];

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://netwit.ca/#organization",
    name: organization.name,
    description: organization.description,
    url: organization.url,
    logo: organization.logo,
    email: organization.email,
    telephone: organization.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: organization.address.streetAddress,
      addressLocality: organization.address.addressLocality,
      addressRegion: organization.address.addressRegion,
      postalCode: organization.address.postalCode,
      addressCountry: organization.address.addressCountry,
    },
    sameAs: organization.sameAs,
    foundingDate: organization.foundingDate,
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: organization.numberOfEmployees,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://netwit.ca/#website",
    name: website.name,
    url: website.url,
    description: website.description,
    publisher: {
      "@id": "https://netwit.ca/#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://netwit.ca/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-CA",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://netwit.ca/#localbusiness",
    name: "Netwit",
    image: "https://netwit.ca/icon.svg",
    url: "https://netwit.ca",
    telephone: organization.phone,
    email: organization.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: organization.address.streetAddress,
      addressLocality: organization.address.addressLocality,
      addressRegion: organization.address.addressRegion,
      postalCode: organization.address.postalCode,
      addressCountry: organization.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 49.2827,
      longitude: -123.1207,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    areaServed: {
      "@type": "Place",
      name: "Vancouver, Canada",
    },
    sameAs: organization.sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchemaMarkup() {
  const itemListElement = services.map((service, index) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      description: service.description,
      url: service.url,
      areaServed: service.areaServed,
      provider: {
        "@id": "https://netwit.ca/#organization",
      },
    },
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "AI Automation Services",
    description:
      "Comprehensive AI automation services including agentic workflow design, sales development, marketing automation, and more.",
    url: "https://netwit.ca/services",
    itemListElement,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

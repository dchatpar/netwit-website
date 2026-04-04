import { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { caseStudies, getPublishedCaseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://netwit.ca";
  const now = new Date();

  // Helper to create lastModified dates for realistic freshness
  const daysAgo = (days: number) => {
    const date = new Date(now);
    date.setDate(date.getDate() - days);
    return date;
  };

  // Priority levels for different page types
  const priority = {
    homepage: 1.0,
    mainSection: 0.9,
    service: 0.8,
    industry: 0.8,
    caseStudy: 0.7,
    blog: 0.7,
    blogPost: 0.6,
    contact: 0.6,
    legal: 0.5,
    utility: 0.4,
  };

  // Change frequency based on page type
  const changeFrequency = {
    blogPost: "monthly" as const,
    blog: "weekly" as const,
    caseStudy: "monthly" as const,
    service: "weekly" as const,
    industry: "weekly" as const,
    homepage: "weekly" as const,
    mainSection: "weekly" as const,
    contact: "monthly" as const,
    legal: "yearly" as const,
    utility: "yearly" as const,
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: daysAgo(7),
      changeFrequency: changeFrequency.homepage,
      priority: priority.homepage,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.mainSection,
      priority: priority.mainSection,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.mainSection,
      priority: priority.mainSection,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: daysAgo(7),
      changeFrequency: changeFrequency.caseStudy,
      priority: priority.caseStudy,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: daysAgo(60),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/about/team`,
      lastModified: daysAgo(90),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/about/mission-values`,
      lastModified: daysAgo(90),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: daysAgo(3),
      changeFrequency: changeFrequency.blog,
      priority: priority.blog,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.contact,
      priority: priority.contact,
    },
    {
      url: `${baseUrl}/grants`,
      lastModified: daysAgo(7),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/trust-center`,
      lastModified: daysAgo(60),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/resources/whitepapers`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/resources/ebooks`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/resources/infographics`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/quote`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.contact,
      priority: priority.contact,
    },
    {
      url: `${baseUrl}/company-overview`,
      lastModified: daysAgo(60),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/careers`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/partners`,
      lastModified: daysAgo(60),
      changeFrequency: changeFrequency.utility,
      priority: priority.utility,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: daysAgo(365),
      changeFrequency: changeFrequency.legal,
      priority: priority.legal,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: daysAgo(365),
      changeFrequency: changeFrequency.legal,
      priority: priority.legal,
    },
  ];

  // Service pages
  const serviceRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/services/agentic-workflow-design`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/ai-sales-development`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/marketing-automation`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/lead-generation`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/conversational-ai`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/crm-automation`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/ai-infrastructure`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/managed-ai-ops`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/email-infrastructure`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/whatsapp-automation`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
    {
      url: `${baseUrl}/services/voice-ai`,
      lastModified: daysAgo(14),
      changeFrequency: changeFrequency.service,
      priority: priority.service,
    },
  ];

  // Industry pages
  const industryRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/industries/real-estate`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/healthcare`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/legal-immigration`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/financial-services`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/ecommerce`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/logistics`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/hospitality`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/education`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/saas`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
    {
      url: `${baseUrl}/industries/professional-services`,
      lastModified: daysAgo(21),
      changeFrequency: changeFrequency.industry,
      priority: priority.industry,
    },
  ];

  // Published case study pages
  const caseStudyRoutes: MetadataRoute.Sitemap = getPublishedCaseStudies().map(
    (cs) => ({
      url: `${baseUrl}/case-studies/${cs.slug}`,
      lastModified: daysAgo(30),
      changeFrequency: changeFrequency.caseStudy,
      priority: priority.caseStudy,
    })
  );

  // Blog post pages
  const blogPostRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: daysAgo(7),
    changeFrequency: changeFrequency.blogPost,
    priority: priority.blogPost,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...caseStudyRoutes,
    ...blogPostRoutes,
  ];
}

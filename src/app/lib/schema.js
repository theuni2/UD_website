// src/app/lib/schema.js

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Uni Discovery",
    url: "https://www.theunidiscovery.com",
    logo: "https://www.theunidiscovery.com/images/Uni%20Discovery-02.png",
    sameAs: [
      "https://www.instagram.com/theunidiscovery/",
      "https://www.linkedin.com/company/88430357/",
    ],
    description:
      "Global university admissions counselling, student profile building, research mentorship, and career exploration.",
    founder: {
      "@type": "Person",
      name: "Ananya Sachdev",
      jobTitle: "Founder",
      alumniOf: "Columbia University",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8146768347",
      contactType: "customer service",
      email: "info@theunidiscovery.com",
    },
  };
}

export function generateServiceSchema({ name, description, url, serviceType = "Educational Counseling" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType,
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    areaServed: ["Global", "India", "United Arab Emirates", "Singapore", "United States", "United Kingdom"],
  };
}

export function generateCourseSchema({ name, description, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    url,
  };
}

export function generateArticleSchema({
  headline,
  description,
  image,
  authorName = "Ananya Sachdev",
  authorTitle = "Founder, Uni Discovery | Columbia Alumna",
  datePublished = "2026-01-15",
  dateModified = "2026-09-23",
  url,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: image ? [image] : ["https://www.theunidiscovery.com/images/hero.png"],
    datePublished,
    dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorTitle,
      url: "https://www.linkedin.com/in/ananya-sachdev/",
    },
    publisher: {
      "@type": "Organization",
      name: "Uni Discovery",
      logo: {
        "@type": "ImageObject",
        url: "https://www.theunidiscovery.com/images/Uni%20Discovery-02.png",
      },
    },
  };
}

export function generateBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

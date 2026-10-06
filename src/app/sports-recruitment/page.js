import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import SportsRecruitmentClient from './SportsRecruitmentClient';

export const metadata = {
  title: "Sports & Athletic Recruitment Consulting | NCAA & Ivy League | Uni Discovery",
  description: "Specialized college sports recruitment consulting for student-athletes. Highlight video editing, NCAA eligibility clearance, coach outreach, Academic Index optimization, and athletic scholarships.",
  keywords: [
    "sports recruitment college consulting",
    "NCAA athletic recruitment",
    "Ivy League sports recruiting",
    "student-athlete admissions",
    "golf recruitment consultant",
    "tennis UTR recruiting",
    "squash college recruiting",
    "college coach outreach",
    "athletic scholarships USA",
    "NCAA Eligibility Center clearance"
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/sports-recruitment",
  },
  openGraph: {
    title: "Turn Your Sport Into Admissions | Athletic Recruitment Consulting",
    description: "Direct college coach outreach, highlight reel production, NCAA eligibility, and athletic scholarship strategy for competitive student-athletes.",
    url: "https://www.theunidiscovery.com/sports-recruitment",
    siteName: "Uni Discovery",
    images: [
      {
        url: "https://www.theunidiscovery.com/images/sports-recruitment-slide.png",
        width: 1200,
        height: 630,
        alt: "Turn Your Sport Into Admissions - Uni Discovery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function SportsRecruitmentPage() {
  const sportsSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Sports & Athletic Recruitment Consulting",
    description: "College sports recruitment guidance for student-athletes targeting NCAA Division I, II, III, NAIA, and Ivy League athletic admissions.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    serviceType: "Athletic College Admissions Consulting",
    areaServed: "Worldwide",
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsSchema) }}
      />
      <Nav />
      <SportsRecruitmentClient />
      <Footer />
    </div>
  );
}

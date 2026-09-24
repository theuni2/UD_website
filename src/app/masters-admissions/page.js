// src/app/masters-admissions/page.js

import React from 'react';
import Navbar from '../component/nav';
import Footer from '../component/footer';
import MastersHero from '../component/masters/hero';
import MastersProfileEvaluator from '../component/masters/profilecal';
import MastersNarrativeComparison from '../component/masters/portfolio';
import MastersTimeline from '../component/masters/timeline';
import PlacementGrid from '../component/masters/testimonial';
import FaqForm from '../component/masters/faq';
import AdmitsSection from '../component/masters/admit';

export const metadata = {
  title: "Masters & MBA Admissions Consultant | Postgraduate Guidance",
  description: "Expert admissions consulting for Masters (MS/MA) and MBA programs worldwide. Work ex positioning, SOP writing, LOR strategy, GRE/GMAT prep, and university selection.",
  keywords: [
    "masters admissions consultant",
    "MBA admissions consultant",
    "postgraduate college guidance",
    "SOP for masters in US UK",
    "top business school admissions",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/masters-admissions",
  },
};

export default function MastersAdmissionsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Masters & MBA Admissions Consulting",
    description: "Postgraduate admissions consulting, profile evaluation, SOP/LOR guidance, and university selection for Masters and MBA programs.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    serviceType: "Postgraduate Admissions Consulting",
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Navbar />
      <MastersHero />
      <MastersProfileEvaluator />
      <AdmitsSection />
      <MastersNarrativeComparison />
      <MastersTimeline />
      <PlacementGrid />
      <FaqForm />
      <Footer />
    </div>
  );
}

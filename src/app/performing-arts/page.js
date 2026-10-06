import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import PerformingArtsClient from './PerformingArtsClient';

export const metadata = {
  title: "Performing Arts & Fine Arts College Admissions Consulting | Uni Discovery",
  description: "Specialized admissions consulting for music, theatre, drama, dance, fine arts, and design. Prescreen editing, portfolio development, ABRSM/Trinity prep, audition coaching, and conservatory recruitment.",
  keywords: [
    "performing arts college consulting",
    "music conservatory admissions",
    "theatre admissions consulting",
    "acting audition coaching",
    "dance prescreen tape",
    "fine arts portfolio development",
    "SlideRoom portfolio consulting",
    "Juilliard admissions consultant",
    "Berklee college admissions",
    "NYU Tisch admissions consulting",
    "Central Saint Martins portfolio"
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/performing-arts",
  },
  openGraph: {
    title: "Turn Your Art Into Admission | Performing & Fine Arts Consulting",
    description: "Expert prescreen tape editing, audition coaching, artist resume curation, and portfolio development for top conservatories and Ivy League universities.",
    url: "https://www.theunidiscovery.com/performing-arts",
    siteName: "Uni Discovery",
    images: [
      {
        url: "https://www.theunidiscovery.com/images/performing-arts-slide.png",
        width: 1200,
        height: 630,
        alt: "Turn Your Art Into Admission - Uni Discovery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function PerformingArtsPage() {
  const artsSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Performing & Fine Arts Admissions Consulting",
    description: "Specialized college admissions consulting for music, drama, dance, fine arts, and design applicants targeting world-class conservatories and Ivy League universities.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    serviceType: "Arts College Admissions Consulting",
    areaServed: "Worldwide",
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artsSchema) }}
      />
      <Nav />
      <PerformingArtsClient />
      <Footer />
    </div>
  );
}

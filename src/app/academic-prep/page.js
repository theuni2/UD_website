// src/app/academic-prep/page.js

import React from 'react';
import Hero from '../component/test_prep/hero';
import WhyRequired from '../component/test_prep/why';
import LuxuryWhyUs from '../component/test_prep/whyus';
import Tutors from '../component/test_prep/mentor';
import Success from '../component/test_prep/success';
import Nav from '../component/nav';
import Footer from '../component/footer';

export const metadata = {
  title: "Academic & Entrance Exam Preparation | SAT, ACT, AP, IB Tutoring",
  description: "Targeted academic preparation and test tutoring for high school students. Prepare for SAT, ACT, AP exams, IB Diploma, and university entrance tests with expert tutors.",
  keywords: [
    "academic test preparation",
    "SAT coaching",
    "ACT tutoring",
    "AP subject exam prep",
    "IB tutoring online",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/academic-prep",
  },
};

export default function AcademicPrepPage() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Global Entrance Exam Preparation",
    description: "Expert tutoring for SAT, ACT, AP, IB, and university entrance exams.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <Nav />
      <Hero />
      <WhyRequired />
      <LuxuryWhyUs />
      <Tutors />
      <Success />
      <Footer />
    </div>
  );
}

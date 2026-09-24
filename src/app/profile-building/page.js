// src/app/profile-building/page.js

import React from "react";
import Nav from "../component/nav";
import Footer from "../component/footer";
import Hero from "../component/profilebuilding/hero";
import Passionproject from "../component/profilebuilding/cards";
import Patnership from "../component/patnership";
import Programs from "../component/profilebuilding/programs";
import Divsecond from "../component/profilebuilding/divsecond";
import Process from "../component/profilebuilding/process";

export const metadata = {
  title: "Student Profile Building for Top Universities | Research & Spikes",
  description: "Strategic student profile building for high schoolers targeting top 30 global universities. High school research mentorship, passion projects, leadership development, and academic spikes.",
  keywords: [
    "student profile building",
    "profile building for top universities",
    "high school research programs",
    "academic spike building",
    "extracurricular positioning",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/profile-building",
  },
};

export default function ProfileBuildingPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Student Profile Building",
    description: "High school research programs, passion projects, and extracurricular spike building for top university admissions.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    serviceType: "Student Profile Development",
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Nav />
      <Hero />
      <Passionproject />
      <Programs />
      <Process />
      <Divsecond />
      <Patnership />
      <Footer />
    </div>
  );
}

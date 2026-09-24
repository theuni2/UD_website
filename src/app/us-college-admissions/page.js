// src/app/us-college-admissions/page.js

import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import Link from 'next/link';

export const metadata = {
  title: "US College Admissions Consultant | Top American University Guidance",
  description: "Expert US university admissions consulting for undergraduate applicants. Complete Common App support, profile building, essay editing, financial aid guidance, and college list strategy.",
  keywords: [
    "US college admissions consultant",
    "US university application guidance",
    "Common App essay editing",
    "Study in US for international students",
    "Top US university admissions",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/us-college-admissions",
  },
};

export default function USCollegeAdmissions() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "US College Admissions Counselling",
    description: "End-to-end guidance for US undergraduate college applications, Common App essays, and profile positioning.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Uni Discovery",
      url: "https://www.theunidiscovery.com",
    },
    serviceType: "College Admissions Guidance",
  };

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <Nav />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-20 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-white/10 text-blue-200 border border-white/20 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block">
            US Undergraduate Counselling
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            US College Admissions Consulting & Strategy
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Navigate the holistic US college application process with expert strategy across Common App, Coalition, ED/EA strategy, essay brainstorming, and extracurricular positioning.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book-a-session"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition text-center"
            >
              Book Consultation Session
            </Link>
            <Link
              href="/study/us"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold py-4 px-8 rounded-xl transition text-center"
            >
              View US University Guide
            </Link>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Comprehensive US Admissions Roadmap
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            US universities evaluate applicants across academics, extracurricular depth, personal essays, recommendations, and institutional fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">1. University Selection & Strategy</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Curate a balanced list of Reach, Match, and Safety colleges customized to your major, geographic preference, and financial aid goals.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">2. Common App & Supplemental Essays</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Transform your personal stories into memorable Common App main essays and prompt-specific supplemental essays.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">3. Activity List Optimization</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Format your 10 Common App activities and honors to highlight leadership, impact, and sustained intellectual engagement.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

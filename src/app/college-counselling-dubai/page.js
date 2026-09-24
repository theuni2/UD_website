// src/app/college-counselling-dubai/page.js

import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import Link from 'next/link';

export const metadata = {
  title: "College Counselling Dubai & UAE | Ivy League & US Admissions",
  description: "Top-rated college admissions counselling in Dubai & UAE. Personalized profile building, Ivy League guidance, Common App essays, and university selection for UAE high school students.",
  keywords: [
    "college counselling Dubai",
    "Ivy League admissions consultant Dubai",
    "US university consultant UAE",
    "study abroad consultant Dubai",
    "education consultant Dubai UAE",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/college-counselling-dubai",
  },
};

export default function CollegeCounsellingDubai() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <Nav />

      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-950 text-white py-20 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-white/10 text-amber-300 border border-amber-400/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block">
            Dubai & UAE Admissions Mentorship
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            College Counselling in Dubai & UAE
          </h1>
          <p className="text-lg md:text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
            Empowering students in Dubai, Abu Dhabi, and across the UAE targeting top US Ivy League, UK Oxbridge, and premier global universities with 1:1 admissions strategy.
          </p>
          <div className="pt-4 flex justify-center">
            <Link
              href="/book-a-session"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition text-center"
            >
              Book 1:1 Session in Dubai
            </Link>
          </div>
        </div>
      </section>

      {/* Local Context */}
      <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Admissions Guidance for UAE International Schools
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            We work closely with students from leading international schools in Dubai and Abu Dhabi studying IB, British A-Levels, and American Diploma curricula.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Global School Expertise</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tailored strategy accounting for UAE grading standards, international school profiles, and competitive applicant pools.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Academic Research Projects</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Connect UAE students with world-class faculty mentors to conduct and publish original research prior to senior application season.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Common App & UCAS Mastery</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Dual US/UK application management, personal statement editing, and strategic early decision selection.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

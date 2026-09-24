// src/app/uk-university-admissions/page.js

import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import Link from 'next/link';

export const metadata = {
  title: "UK & Oxbridge University Admissions Consultant | UCAS Guidance",
  description: "Specialized UK university & Oxbridge (Oxford and Cambridge) admissions consulting. Academic personal statement crafting, UCAS strategy, admissions test prep (MAT, PAT, TSA, LNAT, UCAT), and interview coaching.",
  keywords: [
    "UK university admissions consultant",
    "Oxbridge admissions consultant",
    "UCAS personal statement guidance",
    "Oxford Cambridge application guidance",
    "Study in UK international students",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/uk-university-admissions",
  },
};

export default function UKUniversityAdmissions() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <Nav />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white py-20 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-white/10 text-emerald-300 border border-emerald-400/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block">
            UK & Oxbridge Specialist
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            UK & Oxbridge Admissions Consulting
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Secure offers from Oxford, Cambridge, Imperial, LSE, UCL, and top Russell Group universities with subject-focused super-curricular profile building, UCAS statements, admissions tests, and mock interviews.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/book-a-session"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition text-center"
            >
              Book Consultation Session
            </Link>
            <Link
              href="/study/uk"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold py-4 px-8 rounded-xl transition text-center"
            >
              View UK University Guide
            </Link>
          </div>
        </div>
      </section>

      {/* Key Pillars */}
      <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            How UK University Admissions Differ
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Unlike US holistic admissions, UK admissions are intensely **academic and subject-focused**. Admissions tutors evaluate super-curricular depth, subject passion, exam predictions, and performance in subject-specific entry tests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">1. Super-Curricular Development</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Build academic depth through specialized reading lists, research projects, essay competitions, and academic summer schools.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">2. Academic UCAS Personal Statement</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Write an 80/20 subject-focused Personal Statement analyzing academic concepts, independent reading, and critical thinking.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">3. Entry Test & Interview Prep</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Targeted coaching for Oxbridge entrance tests (MAT, PAT, TSA, LNAT, UCAT) and subject-specific tutorial mock interviews.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

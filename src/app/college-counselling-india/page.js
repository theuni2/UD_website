// src/app/college-counselling-india/page.js

import React from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import Link from 'next/link';

export const metadata = {
  title: "College Counselling India | Ivy League & Global University Admissions",
  description: "Premier college counselling in India for high school students targeting top US, UK, and global universities. CBSE, IB, IGCSE profile building, SAT prep, and founder-led admissions mentorship.",
  keywords: [
    "college counselling India",
    "Ivy League admissions consultant India",
    "US university consultant Delhi Mumbai Bangalore",
    "study abroad consultant India",
    "IB CBSE profile building",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/college-counselling-india",
  },
};

export default function CollegeCounsellingIndia() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col font-sans">
      <Nav />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-950 text-white py-20 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="bg-white/10 text-orange-300 border border-orange-400/30 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest inline-block">
            Top Admissions Mentorship in India
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            College Counselling in India for Global Universities
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Helping CBSE, IB, and IGCSE students across Delhi NCR, Mumbai, Bangalore, Hyderabad, and India secure admits to Ivy League, top-30 US colleges, and UK Russell Group universities.
          </p>
          <div className="pt-4 flex justify-center">
            <Link
              href="/book-a-session"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition text-center"
            >
              Book 1:1 Session in India
            </Link>
          </div>
        </div>
      </section>

      {/* Local Context */}
      <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Tailored Guidance for Indian Education Boards
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Whether you are enrolled in CBSE, ISC, IB Diploma, or Cambridge A-Levels, we understand how global admissions committees evaluate Indian board transcripts, predicted grades, and Indian competitive contexts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">IB & Cambridge Alignment</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Leverage your IB Extended Essay (EE), TOK, and Higher Level (HL) subjects into standout academic spikes and research papers.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">CBSE & ISC Optimization</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Help CBSE/ISC students build extracurricular depth beyond academics through national competitions, Olympiads, and independent research.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Founder-Led Mentorship</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Direct guidance from Ananya Sachdev (Columbia Alumna & 2x Founder) with personalized attention for every student.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

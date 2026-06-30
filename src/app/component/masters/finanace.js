'use client';

import React, { useState } from 'react';

export default function FinancialRoadmap() {
  const [activeRegion, setActiveRegion] = useState('USA');

  const fundingData = {
    USA: {
      headline: "STEM OPT & Assistantship Dominance",
      avgScholarship: "15 Lakhs - 35 Lakhs",
      image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSHChlWNyf40whUoi7I8aPo4wmsgoVFaw648azaoWTj0hrKjPz5Gv9r7Grd-uBIGIBdJMjp4_MKpO0aepM",
      pillars: [
        { title: "Graduate Assistantships (GA)", desc: "Covers 50-100% tuition waivers plus a monthly stipend in exchange for 15-20 hours of research or departmental work per week." },
        { title: "Teaching Assistantships (TA)", desc: "Secured by showcasing strong undergraduate academic scores in core technical or quantitative subjects to assist professors." },
        { title: "36-Month STEM OPT ROI", desc: "Allows Master's graduates to work in the US for up to 3 years post-graduation, enabling rapid loan repayment at US salary scales." }
      ]
    },
    UK: {
      headline: "Accelerated 1-Year Cost Mitigation",
      avgScholarship: "£4,000 - £10,000",
      image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRRehzsNLO3qWqWTE-7UjJzkZZVeSe_-12ygzYul9-oNSa3Ph-2b7nW-1o_2R-OQ_5TvUY7JQo0yTvGL5A",
      pillars: [
        { title: "University-Specific Bursaries", desc: "Automatic or application-based tuition price cuts awarded directly by Russell Group institutions based on academic tiering." },
        { title: "Great & Chevening Grants", desc: "Prestigious, fully-funded national scholarship pools specifically allocated for high-achieving Indian professionals." },
        { title: "1-Year Living Cost Advantage", desc: "Because programs are compressed into 12 months, students save an entire year of rent and living costs compared to US tracks." }
      ]
    },
    Singapore: {
      headline: "Corporate Hub Funding & Subsidies",
      avgScholarship: "15% - 40% Tuition Subsidies",
      image: "https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSHChlWNyf40whUoi7I8aPo4wmsgoVFaw648azaoWTj0hrKjPz5Gv9r7Grd-uBIGIBdJMjp4_MKpO0aepM",
      pillars: [
        { title: "SO Service Obligation Scheme", desc: "The Singapore government offers extensive tuition grants to international students in exchange for a commitment to work in a Singapore-registered company for 3 years." },
        { title: "Corporate-Sponsored Fellowships", desc: "Tech and finance giants partner directly with NUS, NTU, and SMU to fully fund niche Master's cohorts in AI, Data, and Quantitative Finance." },
        { title: "Immediate ASEAN Market ROI", desc: "Graduates transition straight into high-paying multinational roles with incredibly low local tax thresholds." }
      ]
    },
    Europe: {
      headline: "Low Tuition Public Infrastructure",
      avgScholarship: "Up to 100% Tuition Waivers",
      image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRRehzsNLO3qWqWTE-7UjJzkZZVeSe_-12ygzYul9-oNSa3Ph-2b7nW-1o_2R-OQ_5TvUY7JQo0yTvGL5A",
      pillars: [
        { title: "Zero/Low Tuition Fees", desc: "Public universities in countries like Germany, France, and Italy charge nominal semester fees (approx. 覦150-覦500), making them highly affordable." },
        { title: "DAAD & Regional Government Grants", desc: "Comprehensive living allowances (覦900+ per month) given to international applicants displaying strong technical project depth." },
        { title: "Paid Mandatory Internships", desc: "European Master's structures build mandatory 6-month corporate theses into the program, allowing students to earn directly while completing credits." }
      ]
    }
  };

  const currentData = fundingData[activeRegion];

  return (
    <div className="bg-gradient-to-br from-blue-200 via-white to-blue-100 py-24 border-t border-blue-200/50">
      <section className="text-gray-600 body-font">
        <div className="container mx-auto px-5 max-w-6xl">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="mx-auto w-fit rounded-4xl bg-white/60 px-4 py-1 font-extrabold backdrop-blur-md shadow-sm border border-blue-300 text-xs tracking-wider text-blue-800 uppercase mb-3">
              The ROI Engine
            </div>
            <h2 className="sm:text-5xl text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              Financing Your Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">Master's Journey</span>
            </h2>
            <p className="text-base leading-relaxed mx-auto lg:w-2/3 text-gray-600">
              We don't just secure your acceptance letters—we map out dynamic funding roadmaps using scholarship optimization, assistantships, and regional corporate grants.
            </p>
          </div>

          {/* Regional Navigation Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {Object.keys(fundingData).map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 ${
                  activeRegion === region
                    ? 'text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] shadow-lg scale-105'
                    : 'bg-white/80 text-gray-700 hover:bg-white border border-blue-200'
                }`}
              >
                {region} Strategy
              </button>
            ))}
          </div>

          {/* Core Interactive Layout Block */}
          <div className="bg-white/70 backdrop-blur-md border border-white rounded-3xl p-6 sm:p-8 shadow-xl">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8 border-b border-blue-100 pb-8">
              
              {/* Left Column: Visual Asset Panel */}
              <div className="lg:col-span-5 relative h-64 w-full rounded-2xl overflow-hidden shadow-md group">
                <img 
                  src={currentData.image} 
                  alt={currentData.headline}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              </div>

              {/* Right Column: Key Details Panel */}
              <div className="lg:col-span-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Regional Core Focus</span>
                  <h3 className="text-2xl font-bold text-gray-900 mt-0.5">{currentData.headline}</h3>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl px-5 py-3 text-left sm:text-right w-full sm:w-auto">
                  <span className="text-xs font-bold text-[#3B4CCA] uppercase tracking-wider block">Average Attainable Funding</span>
                  <span className="text-xl font-black text-gray-900 mt-0.5 block">{currentData.avgScholarship}</span>
                </div>
              </div>

            </div>

            {/* Pillars Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {currentData.pillars.map((pillar, idx) => (
                <div key={idx} className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4 text-[#3B4CCA] font-bold text-lg">
                    {idx + 1}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{pillar.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Value Action Banner */}
          <div className="mt-12 text-center bg-gradient-to-r from-[#3B4CCA]/5 to-[#6A0DAD]/5 border border-blue-200/60 rounded-2xl p-6">
            <p className="text-sm font-medium text-gray-700">
              💡 <span className="font-bold text-gray-900">Did you know?</span> Over 40% of our admitted students qualify for non-GMAT/GRE corporate stipends or partial tuition fellowships by leveraging our academic profile narrative framework.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
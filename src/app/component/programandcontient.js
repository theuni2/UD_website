'use client';

import React from 'react';
import { motion } from 'framer-motion';

const postgradPrograms = [
  { name: 'Masters', desc: 'MS, MA, & specialized professional programs.' },
  { name: 'MBA', desc: 'Elite business school applications & strategy.' },
  { name: 'LLM', desc: 'Advanced global law tracks and legal profiles.' },
  { name: 'PhD', desc: 'Research proposals & academic mentorship.' },
];

const undergradBranches = [
  'STEM & Engineering', 'Business & Economics', 'Humanities & Social Sciences', 'Creative Arts & Design'
];

const regions = [
  { name: 'United States', code: 'US', delay: 0.1 },
  { name: 'Europe & UK', code: 'EU', delay: 0.2 },
  { name: 'Australia', code: 'AU', delay: 0.3 },
  { name: 'Asia', code: 'AS', delay: 0.4 },
];

export default function ProgramsAndContinents() {
  return (
    <section className="py-24 px-5 bg-gradient-to-br from-blue-50 via-white to-blue-100/50 relative overflow-hidden text-gray-800">
      
      {/* Background Decorative Lighting mimicking the Hero accent layouts */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="mx-auto w-fit rounded-full bg-blue-600/10 px-4 py-1 text-xs font-extrabold tracking-wide text-blue-700 uppercase border border-blue-200 mb-3">
            Global Expertise
          </div>
          <h2 className="title-font sm:text-5xl text-3xl font-extrabold text-gray-900 tracking-tight">
            Comprehensive Guidance Across <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">All Verticals & Continents</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Whether you are building a foundational profile for a Bachelor's degree or polishing research credentials for a doctorate, our global reach secures your placement.
          </p>
        </div>

        {/* Dual Split Track: Postgrads & Undergrads */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          
          {/* Postgrad Track */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/70 backdrop-blur-md border border-gray-200/80 rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white font-bold shadow-md shadow-indigo-200">
                  PG
                </span>
                <h3 className="text-2xl font-bold text-gray-900">Postgrad Programs</h3>
              </div>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Strategic consulting tailored to high-stakes applications requiring complex positioning, letters of intent, and profile cohesion.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {postgradPrograms.map((prog, idx) => (
                  <div key={idx} className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-purple-300 transition-colors">
                    <h4 className="font-bold text-gray-900 text-base">{prog.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{prog.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Undergrad Track */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/70 backdrop-blur-md border border-orange-500/20 rounded-3xl p-8 shadow-xl relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white font-bold shadow-md shadow-orange-200">
                  UG
                </span>
                <h3 className="text-2xl font-bold text-gray-900">Undergrad Verticals</h3>
              </div>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                End-to-end profile alignment addressing the 3Cs (Colleges, Courses & Careers) for high schoolers across all competitive streams.
              </p>
              
              <div className="space-y-3">
                {undergradBranches.map((branch, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white border border-gray-100 py-3 px-4 rounded-xl shadow-sm">
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-semibold text-gray-700 text-sm">{branch}</span>
                  </div>
                ))}
              </div>
            </div>
            
          </motion.div>

        </div>

        {/* Global Footprint Grid */}
        <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl border border-gray-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="md:w-1/3">
              <h3 className="text-xl font-bold mb-2">Our Global Footprint</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Admissions patterns vary by region. We maintain specialist networks across all prime educational hubs to optimize localized strategies.
              </p>
            </div>
            
            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
              {regions.map((region, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: region.delay, duration: 0.4 }}
                  className="bg-white/5 border border-white/10 backdrop-blur-sm p-4 rounded-2xl text-center group hover:border-indigo-400 transition-all duration-300"
                >
                  <div className="text-xs font-mono font-bold text-indigo-400 tracking-wider mb-1 uppercase">
                    {region.code} Hub
                  </div>
                  <div className="font-bold text-white text-sm group-hover:text-indigo-200 transition-colors">
                    {region.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
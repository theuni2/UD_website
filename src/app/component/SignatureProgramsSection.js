'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const programs = [
  {
    src: '/lp.png',
    title: "Passion Project Accelerator",
    description: "Launch your passion projects for participation across Blue Ocean Competition, Diana Awards etc.",
    href: "/passion-project-accelerator",
    color: "from-orange-50 to-orange-100"
  },
  {
    src: '/thinktank.png',
    title: "Research Accelerator",
    description: "A direct research experience under professors & PhDs from Brown University, the IITs, and other global institutions.",
    href: "/research-accelerator",
    color: "from-blue-50 to-blue-100"
  },
  {
    src: '/ignite.png',
    title: "Shadowship",
    description: "Internships to gain firsthand exposure to industry leaders through exclusive shadowing programs at top-tier global firms.",
    href: '/shadowship',
    color: "from-purple-50 to-purple-100"
  },
  {
    src: '/claimit.png',
    title: "Writing Competition",
    description: "A holistic writing program under PhDs from global universities for competitions including the John Locke Essay Competition.",
    href: '/essay-accelerator',
    color: "from-green-50 to-green-100"
  }
];

export default function SignatureProgramsSection() {
  return (
    <section className="relative flex items-center bg-[#fafafa] px-6 py-24 overflow-hidden" id="signature-programs">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
            Signature <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Programs</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Empowering the next generation of leaders through specialized, high-impact career and academic pathways.
          </p>
        </motion.div>

        {/* CSS Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-300 w-full flex flex-col justify-between"
            >
              <div>
                {/* Icon Container */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <img className="w-10 h-10 object-contain" src={program.src} alt={program.title} />
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {program.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-8">
                  {program.description}
                </p>
              </div>

              <a 
                href={program.href} 
                className="inline-flex items-center font-bold text-sm uppercase tracking-wider text-gray-900 group/link mt-auto"
              >
                Explore Program
                <ArrowRight className="ml-2 w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
              </a>

              {/* Decorative accent line */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500 rounded-b-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

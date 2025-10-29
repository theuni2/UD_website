'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function Mathematics() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/mathematics_hero.png"
          alt="Mathematics Stream"
          fill
          className="object-cover rounded-xl opacity-25"
        /> */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Mathematics
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover the language of logic and patterns — build strong analytical, quantitative, and problem-solving skills that open doors to countless global opportunities.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Book Counselling Session
            </button>
          </a>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Study Mathematics */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Mathematics?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Mathematics forms the foundation of innovation, science, and technology. From cryptography and AI algorithms to finance and data analytics, math enables precision, logic, and creativity in problem-solving across industries worldwide.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Universal Relevance',
                desc: 'Mathematics is applied in technology, research, economics, and artificial intelligence making it essential for modern problem-solving.',
              },
              {
                title: 'Analytical Skill Development',
                desc: 'Enhances reasoning, critical thinking, and the ability to analyze complex problems using structured logic.',
              },
              {
                title: 'High-Demand Career Paths',
                desc: 'Mathematicians are highly valued in data science, finance, research, computer science, and academia.',
              },
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Pathways in Mathematics */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Pathways & Opportunities in Mathematics
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Studying mathematics opens pathways to careers in academia, technology, data analysis, and more. Whether you pursue pure or applied math, the discipline builds an intellectual foundation for solving real-world problems.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Pursue higher studies in Applied Mathematics, Statistics, or Computational Science.</li>
            <li>Work in sectors like Finance, Data Analytics, and Artificial Intelligence.</li>
            <li>Contribute to scientific research and technology innovation globally.</li>
            <li>Develop strong mathematical models for real-world systems and forecasting.</li>
          </ul>
        </section>

        {/* Global Opportunities */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Global Opportunities for Mathematics Graduates
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Mathematics graduates are in demand worldwide. With the rise of data-driven decision-making, mathematical expertise is critical in industries such as AI, banking, economics, cybersecurity, and academia.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Research & Academia',
                desc: 'Join top universities or research institutions to contribute to mathematical innovation and theory.',
              },
              {
                title: 'Corporate & Tech Roles',
                desc: 'Work as a data analyst, quant researcher, or algorithm engineer in tech and finance sectors.',
              },
              {
                title: 'Interdisciplinary Careers',
                desc: 'Combine math with computer science, economics, or physics for versatile global roles.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </ul>
        </section>

        {/* How UniDiscovery Helps */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How Uni Discovery Helps You Excel in Mathematics
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery provides personalized counselling to help you explore the best universities and programs in Mathematics across the world. From admission guidance to career planning, we ensure your mathematical journey is meaningful and impactful.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Expert counselling for selecting top Mathematics programs globally.</li>
            <li>Assistance with SOPs, LORs, and university applications.</li>
            <li>Guidance for scholarship and financial aid opportunities.</li>
            <li>Support throughout admission, and post-enrolment processes.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

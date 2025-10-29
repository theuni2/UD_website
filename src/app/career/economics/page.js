'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function EconomicsAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/economics_counselling_hero.png"
          alt="Economics Admission Counselling - Top Global Universities"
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
            Economics Admission Counselling – Top Global Universities
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Achieve your dream of studying Economics at the world’s top 30 universities with expert guidance, strategic planning, and application support.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Book Counselling Session
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        
        {/* Why Study Economics Abroad */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Economics at a Top Global University?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A degree in Economics from one of the world’s top universities offers students a deep understanding of global markets, policy-making, and data-driven decision-making.
            Institutions like Harvard, LSE, MIT, Oxford, and Stanford are renowned for shaping influential economists, policy leaders, and innovators.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'World-Class Faculty & Research',
                desc: 'Learn from Nobel laureates and leading economists at globally recognized universities known for groundbreaking research and academic excellence.',
              },
              {
                title: 'Global Exposure & Opportunities',
                desc: 'Engage with diverse peers, attend international conferences, and gain hands-on experience in global financial systems and policy analysis.',
              },
              {
                title: 'Career Versatility',
                desc: 'An economics degree from a top global university opens doors to finance, consulting, policy, data science, and research careers across the world.',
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

        {/* Getting Admission into Top Economics Schools */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Getting Accepted into the World’s Top 30 Economics Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission into globally ranked Economics programs is highly competitive, requiring strong academic foundations, analytical thinking, and impactful applications.
            With Uni Discovery’s personalized counselling, students can prepare strategically to meet the expectations of these elite institutions.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Maintain strong academic scores in Mathematics, Economics, and related subjects.</li>
            <li>Showcase research work, essays, or projects that reflect analytical and quantitative ability.</li>
            <li>Submit a persuasive Statement of Purpose (SOP) demonstrating interest in economics and global policy.</li>
            <li>Provide strong Letters of Recommendation from academic mentors or professionals.</li>
            <li>Submit standardized test scores such as SAT, ACT, GRE, or GMAT (where required).</li>
          </ul>
        </section>

        {/* Career Outcomes Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Career Outcomes After Studying at Top Global Economics Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Graduates from globally ranked Economics programs hold key positions in governments, international organizations, and top private sector firms.
            The blend of analytical thinking and data interpretation learned at these universities prepares students for impactful global careers.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'International Career Prospects',
                desc: 'Work with top financial institutions, consulting firms, research organizations, and government agencies around the world.',
              },
              {
                title: 'High Growth & Leadership Roles',
                desc: 'Economics graduates from elite universities often advance into leadership roles in finance, public policy, and academia.',
              },
              {
                title: 'Entrepreneurial & Research Opportunities',
                desc: 'Many graduates go on to found startups, lead think tanks, or pursue PhDs in top institutions globally.',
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
            How Uni Discovery Helps You Get Into Top Global Economics Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we help students craft powerful applications for admission into the top 30 Economics programs worldwide.
            From choosing the right university to preparing impactful SOPs, we ensure every student’s journey is strategic and successful.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalized counselling for selecting the best-fit Economics program and university.</li>
            <li>Expert guidance on SOP, LOR, essays, and portfolio preparation.</li>
            <li>Support for standardized test planning (SAT, GRE, GMAT, IELTS, TOEFL).</li>
           
            <li>Assistance with scholarships, fellowships, interview guidance, and financial aid applications.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

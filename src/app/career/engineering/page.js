'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function EngineeringAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/engineering_counselling_hero.png"
          alt="Engineering Admission Counselling - Top Global Universities"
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
            Engineering Admission Counselling – Top Global Universities
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Get expert guidance for admission into the world’s top 30 engineering universities renowned for innovation, research, and global opportunities.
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
        
        {/* Why Study Engineering Abroad */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Engineering at a Top Global University?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Pursuing an engineering degree from one of the world’s top universities gives students access to advanced research facilities,
            renowned faculty, and global industry collaborations. Institutions such as MIT, Stanford, Cambridge, and ETH Zurich
            are known for producing some of the brightest engineering minds shaping the future of technology and innovation.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Recognition & Innovation',
                desc: 'Study cutting-edge fields like AI, Robotics, Renewable Energy, and Aerospace at globally acclaimed institutions leading research and innovation.',
              },
              {
                title: 'High Employability',
                desc: 'Graduates from top engineering universities are highly sought after by global corporations, startups, and research organizations.',
              },
              {
                title: 'Cultural & Professional Exposure',
                desc: 'Engage with diverse peers, international mentors, and industry experts through internships, research projects, and conferences.',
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

        {/* Getting Admission into Top Engineering Schools */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Getting Accepted into the World’s Top 30 Engineering Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission into globally ranked engineering universities requires exceptional academic performance, relevant experience, and strong applications.
            With expert counselling, students can strategically plan their profile to secure a place in top institutions worldwide.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Maintain excellent academic records in Mathematics, Physics, and related subjects.</li>
            <li>Showcase your achievements through projects, research work, and internships.</li>
            <li>Provide strong recommendation letters and a compelling Statement of Purpose (SOP).</li>
            <li>Submit required test scores such as SAT, ACT, GRE, or English proficiency exams (IELTS/TOEFL).</li>
            <li>Highlight leadership, innovation, and extracurricular involvement.</li>
          </ul>
        </section>

        {/* Career Outcomes Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Career Outcomes After Studying at Top Global Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A degree from one of the world’s top engineering universities opens doors to exceptional career opportunities across global industries.
            Students develop advanced technical expertise, leadership skills, and global employability.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Career Opportunities',
                desc: 'Work with leading companies in sectors like technology, energy, manufacturing, and aerospace with global exposure.',
              },
              {
                title: 'Higher Earning Potential',
                desc: 'Graduates from world-renowned universities often secure top-tier roles with competitive compensation packages.',
              },
              {
                title: 'Innovation & Research Pathways',
                desc: 'Opportunities to collaborate with international research centers and pursue advanced degrees or entrepreneurial ventures.',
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
            How Uni Discovery Helps You Get Into Top 30 Global Engineering Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we help students build strong applications for admission to the top 30 engineering universities across the globe.
            Our expert counsellors guide students at every step.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalized guidance for choosing the right university and specialization.</li>
            <li>Comprehensive application support including SOP, LORs, and documentation.</li>
            <li>Test preparation strategy for IELTS, TOEFL, SAT, GRE, or GMAT.</li>
            <li>Interview preparation, and post-admission support.</li>
            <li>Assistance with scholarship and funding opportunities for top institutions.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

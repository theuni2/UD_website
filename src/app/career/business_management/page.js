'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function BusinessManagement() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/business_management_counselling_hero.png"
          alt="Business Management Admission Counselling"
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
            Business Management Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Lead the world of business — get expert guidance to pursue Business and Management programs abroad and shape your leadership journey.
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
        {/* Why Study Business Management Abroad */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Business Management Abroad?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Studying Business Management abroad opens doors to world-class education, diverse cultures, and international business practices. You’ll gain strategic thinking, leadership, and communication skills essential for thriving in today’s global economy.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Exposure',
                desc: 'Learn from top business schools and network with global peers and industry experts.',
              },
              {
                title: 'Entrepreneurial Skills',
                desc: 'Develop the mindset and tools to launch and manage startups or innovative business projects.',
              },
              {
                title: 'Career Advancement',
                desc: 'Gain a competitive edge with global internships and management experience.',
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

        {/* Acceptance Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Getting Acceptance into a Business Management Program Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission to Business and Management programs abroad is based on academic performance, communication skills, and leadership potential. Top universities seek candidates who demonstrate both analytical and managerial capabilities.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Good academic record (preferably 60%+ in relevant subjects).</li>
            <li>English proficiency (IELTS, TOEFL, or equivalent).</li>
            <li>Strong SOP and LORs reflecting leadership, teamwork, and career vision.</li>
            <li>Optional standardized tests like GMAT or GRE for postgraduate programs.</li>
          </ul>
        </section>

        {/* Results of Studying Business Management */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Results of Pursuing Business Management Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A degree in Business Management empowers you to work across industries and regions. Graduates often find roles in consulting, finance, marketing, and entrepreneurship with global corporations or startups.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Career Opportunities',
                desc: 'Work with multinational corporations or start your own business anywhere in the world.',
              },
              {
                title: 'High Growth Potential',
                desc: 'Fast-track your career with roles in management, strategy, or business development.',
              },
              {
                title: 'Leadership & Influence',
                desc: 'Gain decision-making power and influence organizations through strategic leadership.',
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
            How Uni Discovery Guides You Towards a Successful Business Career
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery helps aspiring business professionals choose the best global programs and navigate the complex admission process. From university selection to scholarship applications and visa assistance we ensure your global business dream becomes a reality.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalized guidance for selecting top business schools.</li>
            <li>Expert help with SOPs, LORs, and application documentation.</li>
            <li>Support for scholarships and funding options.</li>
            <li>Post-admission mentoring for internships and global career planning.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

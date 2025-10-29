'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function AICounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/ai_counselling_hero.png"
          alt="Artificial Intelligence Admission Counselling - Top Global Universities"
          fill
          className="object-cover rounded-xl opacity-25"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Artificial Intelligence Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Get expert guidance to study Artificial Intelligence at the world’s top 30 universities — where technology meets innovation.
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

        {/* Why Study AI at Top Global Universities */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Artificial Intelligence at a Top Global University?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Studying Artificial Intelligence at one of the world’s top universities gives students access to cutting-edge research, world-class mentors, and
            real-world innovation opportunities. Institutions like MIT, Stanford, Oxford, ETH Zurich, and Carnegie Mellon lead the global revolution in AI and data science.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Pioneering Research & Technology',
                desc: 'Learn directly from world leaders in AI research working on Robotics, Deep Learning, NLP, and Autonomous Systems.',
              },
              {
                title: 'Hands-on Learning Environment',
                desc: 'Engage in labs, hackathons, and industry collaborations that bring classroom theory into real-world AI applications.',
              },
              {
                title: 'Global Career Edge',
                desc: 'Graduates from top AI universities are recruited by global tech giants, startups, and research organizations shaping the future of technology.',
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

        {/* Getting Admission into Top AI Universities */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Getting Accepted into the World’s Top 30 AI & Computer Science Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admissions to the best AI programs demand a blend of technical excellence, research curiosity, and creative problem-solving.
            Uni Discovery helps you build a standout profile tailored to global expectations through personalized guidance and strategic planning.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Excel in Mathematics, Computer Science, and Programming subjects.</li>
            <li>Build strong coding, ML, and data analysis projects showcasing practical expertise.</li>
            <li>Write a compelling Statement of Purpose (SOP) that highlights innovation and research goals.</li>
            <li>Include recommendation letters from academic or industry professionals in related fields.</li>
            <li>Submit competitive standardized test scores (SAT, GRE, or English proficiency exams).</li>
          </ul>
        </section>

        {/* Career Outcomes Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Career Outcomes After Studying AI at Top Global Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A degree in Artificial Intelligence from a globally ranked university opens pathways to high-impact careers in technology, research, and entrepreneurship.
            Graduates become leaders driving innovation in machine learning, automation, and ethical AI development.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Cutting-Edge Roles',
                desc: 'Work as AI Engineers, Data Scientists, ML Researchers, or Robotics Specialists at global tech organizations.',
              },
              {
                title: 'Research & Innovation',
                desc: 'Contribute to pioneering AI research in healthcare, autonomous systems, sustainability, and human-computer interaction.',
              },
              {
                title: 'Startup & Entrepreneurial Growth',
                desc: 'Leverage your AI expertise to launch or join startups transforming industries through intelligent technologies.',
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
            How Uni Discovery Helps You Get Into Top Global AI Universities
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we guide students aspiring to study Artificial Intelligence at the top 30 global universities.
            Our team provides end-to-end support — from selecting the ideal university to crafting impactful applications and preparing for interviews.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Tailored counselling to select the right AI or Computer Science program.</li>
            <li>Expert assistance in writing SOPs, LORs, and building project portfolios.</li>
            <li>Guidance for standardized tests like GRE, SAT, IELTS, or TOEFL.</li>
            <li>Application management, documentation review, and interview preparation.</li>
            <li>Scholarship and funding guidance for top AI-focused institutions.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

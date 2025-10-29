'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function CyberSecurityAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/cybersecurity_counselling_hero.png"
          alt="Cyber Security Admission Counselling"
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
            Cyber Security Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Protect the digital world — get expert guidance to pursue Cyber Security courses abroad and build a future-ready tech career.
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
        {/* Why Study Cyber Security Abroad */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Cyber Security Abroad?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Cyber Security is one of the most in-demand tech fields globally. Studying abroad exposes you to advanced threat intelligence systems, real-world projects, and global security frameworks that shape modern digital defense.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Cutting-edge Curriculum',
                desc: 'Learn from experts in ethical hacking, cryptography, network defense, and cloud security in globally reputed universities.',
              },
              {
                title: 'High Career Demand',
                desc: 'Graduates enjoy one of the fastest-growing job markets across IT, defense, and government sectors.',
              },
              {
                title: 'Hands-on Global Exposure',
                desc: 'Train in international cyber labs and gain real-world experience protecting digital infrastructures.',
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
            Getting Acceptance into a Cyber Security Program Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission into Cyber Security programs depends on your academic background, programming skills, and problem-solving aptitude. Many universities value practical experience in computer science or IT.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Strong foundation in Computer Science, Mathematics, or IT (usually 60%+ in relevant subjects).</li>
            <li>Proficiency in English through IELTS, TOEFL, or equivalent tests.</li>
            <li>Submission of SOP, LORs, and portfolio showcasing interest or experience in Cyber Security.</li>
            <li>Optional coding or technical assessments depending on the university.</li>
          </ul>
        </section>

        {/* Results of Studying Cyber Security */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Results of Pursuing Cyber Security Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Earning a degree in Cyber Security from a reputed university provides unmatched career opportunities. Graduates can work as security analysts, consultants, penetration testers, or security architects globally.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Career Prospects',
                desc: 'Cyber Security experts are needed worldwide — from tech giants to government intelligence units.',
              },
              {
                title: 'Lucrative Salaries',
                desc: 'Professionals in this domain earn competitive salaries due to the critical nature of their work.',
              },
              {
                title: 'Impactful Work',
                desc: 'Protecting data, infrastructure, and privacy makes Cyber Security one of the most rewarding professions.',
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
            How Uni Discovery Guides You Towards a Successful Cyber Security Career
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery helps you choose the right university and program that aligns with your career goals. Our expert counsellors support you through every step.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalised counselling for Cyber Security universities worldwide.</li>
            <li>Guidance for SOP, LORs, and skill-building for admissions.</li>
            <li>Assistance with scholarships, applications, and visa procedures.</li>
            <li>Post-admission support for internships and global placement opportunities.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

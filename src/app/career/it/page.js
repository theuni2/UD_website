'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function InformationTechnologyAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/information_technology_hero.png"
          alt="Information Technology Admission Counselling"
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
            Information Technology Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Get expert counselling and guidance for top IT programs — from choosing universities to shaping your tech career path.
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
        {/* Why Study IT */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Why Study Information Technology?</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Information Technology is the backbone of modern innovation — driving everything from global business systems to artificial intelligence.
            Studying IT abroad provides access to advanced research, global job markets, and exposure to emerging technologies.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Career Scope',
                desc: 'IT graduates are in high demand globally for roles in software engineering, cybersecurity, data management, and more.',
              },
              {
                title: 'Cutting-Edge Learning',
                desc: 'Gain hands-on experience in cloud computing, IoT, blockchain, and cybersecurity through advanced labs and projects.',
              },
              {
                title: 'Innovation-Driven Roles',
                desc: 'Work on digital transformation, automation, and future tech that reshapes industries worldwide.',
              },
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Admission Process */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Admission Process for IT Programs</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Top universities look for a blend of technical foundation, analytical skills, and project experience. Early preparation and a strong portfolio
            are key to securing admission.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Academic background: strong scores in computer science, mathematics, or related fields.</li>
            <li>Programming knowledge in languages like C++, Java, Python, or JavaScript.</li>
            <li>Portfolio: showcase of web apps, software projects, or research in IT domains.</li>
            <li>Letters of Recommendation and a well-written Statement of Purpose (SOP).</li>
            <li>English proficiency test scores (IELTS/TOEFL) and GRE if required.</li>
          </ul>
        </section>

        {/* Career Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Career Opportunities After IT Studies</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Graduates in IT can pursue careers in diverse fields — from software development to cloud architecture and network security — with global demand
            across sectors.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Software Developer / Engineer',
                desc: 'Design and develop applications that power everyday business and technology systems.',
              },
              {
                title: 'Cybersecurity Analyst',
                desc: 'Protect digital infrastructures, investigate threats, and ensure data integrity across networks.',
              },
              {
                title: 'Cloud & Network Specialist',
                desc: 'Work with AWS, Azure, and other platforms to deploy and maintain scalable cloud solutions.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">How Uni Discovery Supports Your IT Journey</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery offers tailored guidance for aspiring IT professionals — from profile evaluation to visa and career planning. Our experts ensure
            you make informed choices that align with your tech ambitions.
          </p>

          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalized counselling for IT-focused university selection.</li>
            <li>Guidance for SOP writing, documentation, and technical project showcases.</li>
            <li>Assistance with applications, visa processes, and interview preparation.</li>
            <li>Post-admission support with internships and global tech career mapping.</li>
          </ul>
        </section>

        {/* Key IT Skills */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Essential Skills for a Successful IT Career</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">These technical and professional skills strengthen both your academic and career prospects.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Programming (C++, Python, Java)',
              'Database Management (SQL, MongoDB)',
              'Networking & Cloud Computing',
              'Cybersecurity Basics',
              'Web Development (React, Node.js)',
              'Data Analytics & Visualization',
              'Agile Methodologies & DevOps',
              'Project & Team Collaboration Tools'
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-white p-4 rounded-xl shadow text-sm text-gray-700"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </section>

      </div>

      <Footer />
    </div>
  );
}

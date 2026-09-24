'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function DigitalMarketingSummerProgramme() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero/dg.png"
          alt="Digital Marketing Summer Programme"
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
            Digital Marketing Summer Programme
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Learn the art of online brand growth — from social media strategies to SEO and digital ad campaigns with expert-led guidance.
          </p>
          <a href="/contact">

            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
              Enroll Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Join the Programme */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Join the Digital Marketing Summer Programme?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            This summer, gain hands-on experience in building, analyzing, and scaling digital campaigns. The programme covers the latest tools and techniques used by marketing professionals worldwide.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Practical Learning',
                desc: 'Work on real-time projects including ad campaigns, social media planning, and SEO strategies.',
              },
              {
                title: 'Expert Mentorship',
                desc: 'Learn directly from marketing strategists and digital consultants with industry experience.',
              },
              {
                title: 'Career-Oriented Skills',
                desc: 'Build your portfolio with measurable outcomes and certifications recognized by employers.',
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

        {/* Skills Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Skills You’ll Gain
          </h2>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Search Engine Optimization (SEO) and Search Engine Marketing (SEM).</li>
            <li>Social Media Marketing (SMM) and Influencer Strategy.</li>
            <li>Google Ads, Meta Ads, and Performance Marketing.</li>
            <li>Data Analytics and Campaign Reporting.</li>
            <li>Content Marketing and Email Automation.</li>
          </ul>
        </section>

        {/* Career Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Programme Outcomes
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            By the end of the programme, participants will have developed a complete understanding of digital marketing channels and how to use them to grow any brand effectively.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Portfolio-Ready Projects',
                desc: 'Showcase real campaign performance metrics and case studies in your resume.',
              },
              {
                title: 'Industry Certification',
                desc: 'Receive a recognized completion certificate and internship opportunity with Uni Discovery partners.',
              },
              {
                title: 'Networking Opportunities',
                desc: 'Engage with industry mentors and peers for future collaborations and internships.',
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

        {/* How Uni Discovery Helps */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How Uni Discovery Supports Your Digital Marketing Journey
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery helps aspiring marketers achieve excellence by providing expert guidance, live workshops, and global exposure opportunities. Whether you’re a student or professional, our tailored mentoring helps you grow in the fast-paced digital industry.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Guidance from certified digital marketing professionals.</li>
            <li>Hands-on workshops and mentorship sessions.</li>
            <li>Placement and internship support through our global partner network.</li>
            <li>Access to real campaign dashboards and analytics tools.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}
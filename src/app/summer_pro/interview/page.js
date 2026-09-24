'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function UniversityInterviewSkills() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero/interview.png"
          alt="University Interview Skills"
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
            University Interview Skills Programme
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Master the art of university interviews with confidence, clarity, and professionalism — guided by admission experts and mentors.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Enroll Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Join */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Join the University Interview Skills Programme?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            University interviews can be the key deciding factor in admissions — especially for top-tier institutions. This programme helps students understand interview expectations, prepare effective responses, and develop the confidence to stand out.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Expert-Led Coaching',
                desc: 'Train with experienced counsellors who have guided students through global university interviews.',
              },
              {
                title: 'Mock Interviews',
                desc: 'Participate in simulated interviews and receive personalized feedback to improve your performance.',
              },
              {
                title: 'Holistic Preparation',
                desc: 'Learn to communicate your achievements, goals, and personality with clarity and authenticity.',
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
            Skills You’ll Develop
          </h2>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Effective communication and articulation of thoughts.</li>
            <li>Confidence and composure during one-on-one interviews.</li>
            <li>Understanding body language and non-verbal cues.</li>
            <li>Structuring impactful answers for common and tricky questions.</li>
            <li>Personal storytelling to make a lasting impression.</li>
          </ul>
        </section>

        {/* Programme Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Programme Outcomes
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            By the end of the programme, participants will have mastered university interview strategies that showcase their best qualities and align with admission expectations.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Confident Delivery',
                desc: 'Speak clearly, concisely, and confidently in both formal and casual interviews.',
              },
              {
                title: 'Impressive Portfolio Presentation',
                desc: 'Effectively communicate your achievements, extracurriculars, and goals.',
              },
              {
                title: 'Admission Success',
                desc: 'Increase your chances of securing offers from top universities worldwide.',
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
            How Uni Discovery Prepares You for Success
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery’s personalized coaching ensures that every student is prepared not just to answer questions, but to make a memorable impression. Our mock interviews and feedback sessions are designed to bring out your confidence and uniqueness.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Personalized coaching sessions with global counsellors.</li>
            <li>Mock interviews tailored to specific universities and programmes.</li>
            <li>Interview strategy guides and practice materials.</li>
            <li>One-on-one feedback and improvement tracking.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

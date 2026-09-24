'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function LeadershipSummerProgramme() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero/leder.png"
          alt="Leadership Summer Programme"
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
            Leadership Summer Programme
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover the leader within you — enhance your communication, decision-making, and team-building skills through this transformative summer experience.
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
            Why Join the Leadership Summer Programme?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The Leadership Summer Programme is designed to nurture future leaders by combining theory, practice, and experiential learning. Participants will engage in workshops, real-world simulations, and collaborative projects that strengthen essential leadership qualities.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Develop Core Leadership Skills',
                desc: 'Build communication, empathy, and problem-solving abilities through interactive sessions.',
              },
              {
                title: 'Collaborative Learning',
                desc: 'Work in teams on real-world projects that test your leadership potential in action.',
              },
              {
                title: 'Global Mentorship',
                desc: 'Learn from experienced leaders, entrepreneurs, and executives across various industries.',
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
            <li>Effective communication and active listening.</li>
            <li>Decision-making and strategic thinking.</li>
            <li>Conflict resolution and team collaboration.</li>
            <li>Emotional intelligence and adaptability.</li>
            <li>Public speaking and presentation mastery.</li>
          </ul>
        </section>

        {/* Programme Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Programme Outcomes
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Upon completion, students will be equipped with essential leadership qualities that make them stand out in academic, professional, and entrepreneurial environments.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Leadership Confidence',
                desc: 'Gain confidence to lead projects, teams, and initiatives effectively.',
              },
              {
                title: 'Networking & Mentorship',
                desc: 'Connect with industry experts, mentors, and like-minded peers for long-term growth.',
              },
              {
                title: 'Certified Achievement',
                desc: 'Earn a Leadership Excellence Certificate to enhance your career profile.',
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
            How Uni Discovery Supports Your Leadership Journey
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery helps young leaders unlock their potential through immersive programmes, personalized mentorship, and skill-building experiences. Our curriculum ensures every participant grows into a confident, capable leader ready for the global stage.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Workshops with leadership coaches and executives.</li>
            <li>Interactive sessions focused on teamwork and vision-building.</li>
            <li>One-on-one mentoring to develop leadership strengths.</li>
            <li>Global exposure through diverse cultural learning experiences.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

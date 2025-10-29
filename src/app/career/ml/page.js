'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function MachineLearningAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/machine_learning_hero.png"
          alt="Machine Learning Admission Counselling"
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
            Machine Learning Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Expert mentorship to help you secure admission to top Machine Learning programs worldwide — from university selection to research guidance.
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
        {/* Why Study Machine Learning */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Why Study Machine Learning?</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Machine Learning is transforming industries through automation, prediction, and intelligent decision-making. Pursuing an ML-focused degree abroad
            opens opportunities in AI research, robotics, and data-driven innovation at global tech companies.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'High-Impact Field',
                desc: 'Work on cutting-edge AI technologies like computer vision, NLP, and reinforcement learning to shape the future of tech.',
              },
              {
                title: 'Global Research Opportunities',
                desc: 'Collaborate with world-class universities and labs contributing to breakthrough innovations in deep learning and AI.',
              },
              {
                title: 'Lucrative Career Growth',
                desc: 'Machine Learning professionals are among the highest-paid in data-driven industries worldwide.',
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

        {/* Admission Requirements */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Admission Requirements for ML Programs</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission to top ML programs requires a strong technical background, research potential, and coding expertise. Early preparation helps craft a standout profile.
          </p>

          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Strong academic record in computer science, mathematics, or engineering disciplines.</li>
            <li>Hands-on experience with Python, TensorFlow, PyTorch, and related ML tools.</li>
            <li>Published research papers, Kaggle rankings, or impactful projects strengthen your profile.</li>
            <li>Statement of Purpose (SOP) showcasing research interests and long-term goals.</li>
            <li>English proficiency tests (IELTS/TOEFL) and GRE (optional for some universities).</li>
          </ul>
        </section>

        {/* Career Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Career Outcomes After Studying ML</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Graduates in ML can pursue careers in AI engineering, robotics, research, and data science, contributing to major innovations across tech industries.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI / ML Engineer',
                desc: 'Design, train, and deploy intelligent models that power next-generation systems and automation.',
              },
              {
                title: 'Research Scientist',
                desc: 'Work in R&D teams at global companies or universities to push the boundaries of artificial intelligence.',
              },
              {
                title: 'Data Scientist / Analyst',
                desc: 'Leverage ML models to extract actionable insights from large datasets and inform strategic decisions.',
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">How Uni Discovery Supports Your ML Journey</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery mentors guide students through every step — from building research portfolios to preparing for interviews and admissions in elite ML programs.
          </p>

          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Profile evaluation and university shortlisting for ML-focused programs.</li>
            <li>End-to-end support in creating impactful SOPs, LORs, and research portfolios.</li>
            <li>Guidance for ML projects, Kaggle competitions, and academic publishing.</li>
            <li>Assistance with application, and scholarship documentation.</li>
          </ul>
        </section>

        {/* Key ML Skills */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Core Skills for Machine Learning Success</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">Master these essential tools and skills to excel in ML programs and research roles.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Python, TensorFlow, PyTorch',
              'Mathematics & Linear Algebra',
              'Deep Learning Architectures (CNNs, RNNs, Transformers)',
              'Data Preprocessing & Feature Engineering',
              'Statistics & Probability',
              'MLOps & Model Deployment',
              'Research & Paper Writing Skills',
              'Version Control & Reproducibility'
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

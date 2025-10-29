'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function DataScienceAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/data_science_hero.png"
          alt="Data Science Admission Counselling"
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
            Data Science Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Get expert guidance to join top Data Science programs worldwide — from university shortlisting to interviews and placements.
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
        {/* Why Study Data Science */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Why Study Data Science?</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Data Science blends statistics, programming, and domain knowledge to extract actionable insights from data. Whether you aim for industry roles
            in analytics, machine learning engineering, or research, a strong Data Science degree opens high-growth career paths.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'High Demand & Salary',
                desc: 'Data Scientists, ML Engineers and Analysts are among the most sought-after and well-paid professionals across industries.',
              },
              {
                title: 'Cross-Industry Opportunities',
                desc: 'Work with healthcare, finance, e‑commerce, robotics, and many more — data skills translate across domains.',
              },
              {
                title: 'Research & Innovation',
                desc: 'Contribute to cutting-edge ML/AI research or build scalable data products used by millions.',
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Getting Into Data Science Programs</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admissions vary by country and university from BSc/MS to specialized bootcamp pathways. Strong math, programming, and project experience
            significantly boost your chances.
          </p>

          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Academic background: strong scores in mathematics, statistics, or related fields (BSc/BE/BTech for postgraduate entries).</li>
            <li>Programming skills: familiarity with Python/R and data libraries (pandas, NumPy, scikit-learn, PyTorch/TensorFlow).</li>
            <li>Portfolio: projects, Kaggle notebooks, research or internships demonstrating applied skills.</li>
            <li>Standardized tests / interviews: GRE (sometimes), coding tests or university interviews depending on the program.</li>
            <li>English proficiency: IELTS/TOEFL where applicable.</li>
          </ul>
        </section>

        {/* Career Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Career Outcomes & Growth</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A Data Science degree prepares you for multiple roles from data analyst to machine learning engineer and data engineering with clear growth
            into senior technical or managerial tracks.
          </p>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Data Scientist / ML Engineer',
                desc: 'Design models, run experiments, and deploy ML systems that power products and decisions.',
              },
              {
                title: 'Data Engineer / MLOps',
                desc: 'Build scalable data infrastructure and pipelines to ensure reliable model operations.',
              },
              {
                title: 'Product & Research Roles',
                desc: 'Move into product analytics, AI research, or start-ups leveraging data as a core asset.',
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">How Uni Discovery Guides Your Data Science Journey</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Uni Discovery offers tailored support for Data Science applicants: curated shortlists, project and portfolio coaching, mock interviews, and
            placement-oriented career guidance.
          </p>

          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Program shortlisting based on goals: science, research, or product-focused careers.</li>
            <li>Resume, SOP & portfolio reviews with practical, hands-on improvements.</li>
            <li>Project mentorship: build and polish 2–3 flagship projects to showcase to admissions and recruiters.</li>
            <li>Interview prep, coding tests and career mapping for placements and internships.</li>
          </ul>
        </section>

        {/* Quick Skills & Tools */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Skills & Tools You Should Master</h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">Practical skills that make your application and early career stand out.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Python (pandas, NumPy)',
              'Machine Learning (scikit-learn, PyTorch)',
              'Data Visualization (matplotlib, seaborn, Plotly)',
              'SQL & Data Warehousing',
              'Statistics & Probability',
              'Big Data (Spark)',
              'Deployment & MLOps (Docker, Kubernetes)',
              'Portfolio Projects & Git'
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

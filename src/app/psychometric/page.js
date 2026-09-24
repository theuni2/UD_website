'use client';

import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function PsychometricTest() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-br from-blue-200 via-white to-blue-100 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/hero/test.png"
          alt="Psychometric Test for Students"
          fill
          className="object-cover opacity-25"
        /> */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-600 mb-4 drop-shadow-lg">
            Psychometric Test for Students
          </h1>
          <p className="text-lg md:text-2xl text-gray-600 mb-6 drop-shadow-md">
            A scientific approach to understanding students’ abilities, interests, and potential — guiding better educational and career decisions.
          </p>
          <a href="/contact">
            <button className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]  font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Book Your Test
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">

        {/* Introduction */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Understanding Psychometric Testing for Students
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Psychometric tests are essential psychological assessments used by educational professionals to evaluate a student’s learning abilities,
            personality traits, and cognitive strengths. The two fundamental components of psychometric testing — <strong>reliability</strong> and <strong>validity</strong> — ensure
            that each result is consistent, accurate, and reflective of true capability.
          </p>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            These tests are commonly undertaken by students from kindergarten to middle school and also administered by teachers, counselors,
            guardians, and youth mentors. Psychometric assessments reveal valuable insights into intelligence, socialization, emotional awareness,
            and learning aptitude.
          </p>
        </section>

        {/* Key Factors */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Key Factors That Influence Psychometric Testing
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Socialization & Personality',
                desc: 'A student’s social behavior and emotional patterns impact how they interpret and respond to test stimuli.',
              },
              {
                title: 'Cognitive Intelligence',
                desc: 'Tests measure logical reasoning, memory, and the ability to recall and analyze information effectively.',
              },
              {
                title: 'Learning Attitude',
                desc: 'Understanding motivation and interest in various subjects helps design more effective learning strategies.',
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

        {/* Types of Tests */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Types of Psychometric Tests Used
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Depending on the objective, psychometric evaluations can involve a range of standardized tests, each assessing different aspects of a student's mind and behavior:
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li><strong>Myers-Briggs Type Indicator (MBTI):</strong> Identifies personality types and decision-making patterns.</li>
            <li><strong>Thematic Apperception Test (TAT):</strong> Evaluates emotional responses and social perception through storytelling.</li>
            <li><strong>Rorschach Inkblot Test (RIT):</strong> Analyzes thought processes and subconscious interpretations.</li>
          </ul>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Each test provides a unique window into the student’s mindset and learning capacity, helping educators craft personalized growth plans.
          </p>
        </section>

        {/* Importance and Application */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Psychometric Testing Matters
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Psychometric assessments allow educators and counselors to gain an in-depth understanding of a student’s strengths, challenges, and
            preferred learning style. The insights go beyond academics, offering guidance for subjects like arts, music, or sports — ensuring a holistic
            developmental approach.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Helps teachers design effective teaching methods tailored to each student.</li>
            <li>Assists counselors in career guidance and emotional support.</li>
            <li>Provides parents with a clear understanding of their child’s potential and behavior.</li>
            <li>Encourages students to understand themselves and make better academic choices.</li>
          </ul>
        </section>

        {/* Administration & Best Practices */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Conducting and Administering the Test
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Administering a psychometric test involves careful planning — from preparing questions to interpreting the results.
            Educational institutions are advised to collaborate with trained psychologists and licensed professionals to ensure accurate outcomes.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Book a certified testing center in advance to ensure timely scheduling.</li>
            <li>Teachers and educators should undergo test administration training.</li>
            <li>Use standardized preparation materials from verified educational sources.</li>
            <li>Ensure confidentiality and ethical handling of student data.</li>
          </ul>
        </section>

        {/* How Uni Discovery Helps */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How Uni Discovery Supports Psychometric Testing
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we guide schools, parents, and students through the entire psychometric testing journey — from choosing the right assessment
            to understanding and applying the results. Our experts ensure the process is professional, insightful, and student-centered.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Access to certified testing professionals and psychologists.</li>
            <li>Comprehensive reporting with personalized feedback.</li>
            <li>Workshops to interpret results for academic and career planning.</li>
            <li>Follow-up counselling to monitor progress and performance over time.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

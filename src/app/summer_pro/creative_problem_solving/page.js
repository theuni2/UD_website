'use client';

import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function CreativeProblemSolving() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero/cps.png"
          alt="Creative Problem Solving Summer Course"
          fill
          className="object-cover opacity-25"
        />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Creative Problem Solving Summer Course
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Unlock your creativity, enhance your problem-solving mindset, and learn to think innovatively to tackle real-world challenges.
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

        {/* About Course */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            About the Creative Problem Solving Summer Course
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The Creative Problem Solving Summer Course is designed to equip students with the tools and mindset to think critically, generate innovative ideas, 
            and find effective solutions to real-world problems. This program emphasizes hands-on learning through workshops, brainstorming sessions, 
            and group projects that simulate real challenges faced in various industries.
          </p>
        </section>

        {/* Key Learning Outcomes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What You'll Learn
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Creative Thinking Frameworks',
                desc: 'Learn structured approaches like design thinking and lateral thinking to approach problems creatively.',
              },
              {
                title: 'Collaborative Innovation',
                desc: 'Work in teams to brainstorm, evaluate, and present innovative solutions to practical problems.',
              },
              {
                title: 'Critical Analysis Skills',
                desc: 'Develop analytical skills to evaluate challenges logically and make data-informed creative decisions.',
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

        {/* Benefits Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Join This Course?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            This summer course offers a unique opportunity to develop creativity and leadership skills that are vital for success in any field. 
            Students engage in interactive challenges, innovation labs, and real-world projects to apply what they learn in dynamic environments.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Enhance problem-solving and decision-making capabilities.</li>
            <li>Build teamwork and communication skills through group activities.</li>
            <li>Receive mentorship from experienced educators and innovators.</li>
            <li>Gain a competitive edge for university admissions and career growth.</li>
          </ul>
        </section>

        {/* How Uni Discovery Helps */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How Uni Discovery Supports Your Learning Journey
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we provide more than just learning — we help you transform your way of thinking. 
            Our expert mentors and practical teaching methodology ensure every participant leaves with enhanced creativity, confidence, and problem-solving skills.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Expert-led workshops and mentorship.</li>
            <li>Project-based learning with real-world relevance.</li>
            <li>Personalized feedback to strengthen creative reasoning.</li>
            <li>Certification of completion for university and career portfolios.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

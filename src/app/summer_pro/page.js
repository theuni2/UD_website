'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

const programmes = [
  {
    name: 'Yale Young Global Scholars',
    logo: '/images/summer_school/yale.png',
    link: 'https://globalscholars.yale.edu/',
  },
  {
    name: 'MIT Research Science Institute (RSI)',
    logo: '/images/summer_school/rsi.png',
    link: 'https://www.cee.org/programs/research-science-institute',
  },
  {
    name: 'Harvard Pre-College Program',
    logo: '/images/summer_school/hss.png',
    link: 'https://summer.harvard.edu/high-school-programs/pre-college-program/',
  },
  {
    name: 'Stanford Summer Institutes',
    logo: '/images/summer_school/sss.png',
    link: 'https://summerinstitutes.stanford.edu/',
  },
  {
    name: 'Oxford Summer School',
    logo: '/images/summer_school/oss.png',
    link: 'https://www.oxford-royale.com/summer-schools/',
  },
  {
    name: 'UC Berkeley Global Summer Sessions',
    logo: '/images/summer_school/uc.png',
    link: 'https://summer.berkeley.edu/',
  },
];

const programmeDetails = [
  {
    name: 'Yale Young Global Scholars',
    image: '/images/summer_school/yale.png',
    description:
      'Yale Young Global Scholars (YYGS) is one of the most prestigious summer academic enrichment programs for high school students. It brings together students from over 150 countries to explore topics in STEM, humanities, and global affairs through lectures, seminars, and collaborative projects. Participants experience Yale’s intellectual culture and gain early exposure to college-level academic life.',
  },
  {
    name: 'MIT Research Science Institute (RSI)',
    image: '/images/summer_school/rsi.png',
    description:
      'The MIT Research Science Institute (RSI) is a fully funded summer program that combines on-campus scientific theory courses with research mentorship. Hosted by MIT and the Center for Excellence in Education, RSI allows outstanding students to conduct original, cutting-edge scientific research under the guidance of leading scientists and professors.',
  },
  {
    name: 'Harvard Pre-College Program',
    image: '/images/summer_school/hss.png',
    description:
      'The Harvard Pre-College Program offers an intensive two-week residential experience where high school students explore subjects ranging from neuroscience to creative writing. Participants experience Harvard’s rigorous academic environment, engage with faculty, and develop critical thinking and leadership skills.',
  },
  {
    name: 'Stanford Summer Institutes',
    image: '/images/summer_school/sss.png',
    description:
      'Stanford Summer Institutes provide a unique opportunity for high-achieving students to study advanced topics across disciplines such as engineering, business, law, and AI. The program emphasizes collaboration, innovation, and real-world problem-solving through workshops, labs, and lectures by Stanford faculty.',
  },
  {
    name: 'Oxford Summer School',
    image: '/images/summer_school/oss.png',
    description:
      'The Oxford Summer School offers academically ambitious students the chance to study in one of the world’s oldest universities. With courses in philosophy, economics, medicine, and law, students experience Oxford-style tutorials, participate in cultural excursions, and network with peers from around the globe.',
  },
  {
    name: 'UC Berkeley Global Summer Sessions',
    image: '/images/summer_school/uc.png',
    description:
      'UC Berkeley Global Summer Sessions attract students from across the world to study subjects like data science, business, and public policy. Participants earn college credit, experience American campus life, and explore the San Francisco Bay Area while attending one of the world’s leading universities.',
  },
];

export default function TopGlobalSummerProgramme() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-800 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/summer_school/yale.png"
          alt="Top Global Summer Programmes"
          fill
          className="object-cover opacity-25"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Top Global Summer Programmes
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore the world’s best pre-university and research programs at leading global institutions.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Apply Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Attend Global Summer Programmes */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Attend Global Summer Programmes?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Global summer programs at top universities provide unparalleled exposure to world-class academics, research environments, and international networks. These experiences foster intellectual curiosity, leadership, and global citizenship.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Academic Excellence',
                desc: 'Learn from professors and researchers at top global universities.',
              },
              {
                title: 'Global Networking',
                desc: 'Collaborate with bright minds from different cultures and countries.',
              },
              {
                title: 'University Experience',
                desc: 'Get a taste of campus life at leading international institutions.',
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
                <h3 className="font-semibold text-xl mb-2 text-black">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        {/* Programmes Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Featured Global Summer Programmes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {programmes.map((prog) => (
              <motion.div
                key={prog.name}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer bg-white p-6 rounded-xl shadow-md hover:shadow-2xl flex flex-col items-center transition"
                onClick={() =>
                  setSelected(programmeDetails.find((p) => p.name === prog.name))
                }
              >
                <Image
                  src={prog.logo}
                  alt={prog.name}
                  width={100}
                  height={100}
                  className="mb-4 object-contain rounded-xl"
                />
                <h3 className="text-lg font-semibold text-center text-black">
                  {prog.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Modal for Details */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white max-w-lg w-full mx-4 p-8 rounded-2xl shadow-2xl relative"
            >
              <button
                className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
              <div className="flex flex-col items-center text-center space-y-4">
                <Image
                  src={selected.image}
                  alt={selected.name}
                  width={250}
                  height={380}
                  className="object-contain mb-4 rounded-xl"
                />
                <h3 className="text-2xl font-bold text-gray-800">
                  {selected.name}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {selected.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

const universities = [
  {
    name: 'ETH Zurich',
    logo: '/images/collegelogo/sing1.png',
    link: 'https://ethz.ch/en.html',
  },
  {
    name: 'University of Zurich',
    logo: '/images/collegelogo/sing2.png',
    link: 'https://www.uzh.ch/en.html',
  },
  {
    name: 'EPFL (École Polytechnique Fédérale de Lausanne)',
    logo: '/images/collegelogo/sing3.png',
    link: 'https://www.epfl.ch/en/',
  },
  {
    name: 'University of Geneva',
    logo: '/images/collegelogo/sing4.png',
    link: 'https://www.unige.ch/',
  },
];

const universitiesdet = [
  {
    name: 'ETH Zurich',
    image: '/images/collegelogo/sing1.png',
    description:
      'ETH Zurich is one of the world’s leading universities for science, technology, and engineering, renowned for cutting-edge research and innovation.',
  },
  {
    name: 'University of Zurich',
    image: '/images/collegelogo/sing2.png',
    description:
      'The University of Zurich is Switzerland’s largest and most diverse university, offering strong programs in arts, sciences, law, and business.',
  },
  {
    name: 'EPFL (École Polytechnique Fédérale de Lausanne)',
    image: '/images/collegelogo/sing3.png',
    description:
      'EPFL is a top-ranked research university in Lausanne, known for excellence in engineering, technology, and natural sciences.',
  },
  {
    name: 'University of Geneva',
    image: '/images/collegelogo/sing4.png',
    description:
      'The University of Geneva is internationally recognized for humanities, social sciences, natural sciences, and international relations.',
  },
];

export default function StudyInSwitzerlandClient() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/switzerland.png"
          alt="Study in Switzerland"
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
            Study in Switzerland
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover world-class universities, research opportunities, and an international environment in Switzerland.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Apply Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Switzerland?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Switzerland offers world-renowned technical universities, high living standards, and unparalleled research facilities.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Top-ranked Universities',
                desc: 'ETH Zurich and EPFL rank among the top 10 universities globally for engineering and technology.',
              },
              {
                title: 'Global Research Hub',
                desc: 'Access state-of-the-art laboratories, CERN research projects, and multinational industry partnerships.',
              },
              {
                title: 'Multilingual Culture',
                desc: 'Experience a multilingual, safe, and highly connected European environment.',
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

        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Top Universities in Switzerland
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {universities.map((uni) => (
              <motion.div
                key={uni.name}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer bg-white p-6 rounded-xl shadow-md hover:shadow-2xl flex flex-col items-center transition"
                onClick={() =>
                  setSelected(universitiesdet.find((u) => u.name === uni.name))
                }
              >
                <Image
                  src={uni.logo}
                  alt={uni.name}
                  width={100}
                  height={100}
                  className="mb-4 object-contain rounded-xl"
                />
                <h3 className="text-lg font-semibold text-center text-black">
                  {uni.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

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

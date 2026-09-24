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
    name: 'The University of Hong Kong (HKU)',
    logo: '/images/collegelogo/uofhong.png',
    link: 'https://www.hku.hk/',
  },
  {
    name: 'The Chinese University of Hong Kong (CUHK)',
    logo: '/images/collegelogo/cuhk.png',
    link: 'https://www.cuhk.edu.hk/',
  },
  {
    name: 'The Hong Kong University of Science and Technology (HKUST)',
    logo: '/images/collegelogo/hku.png',
    link: 'https://www.hkust.edu.hk/',
  },
  {
    name: 'City University of Hong Kong (CityU)',
    logo: '/images/collegelogo/cu.png',
    link: 'https://www.cityu.edu.hk/',
  },
];

const universitiesdet = [
  {
    name: 'The University of Hong Kong (HKU)',
    image: '/images/topcollege/chk.png',
    description:
      'The University of Hong Kong (HKU) is the oldest and most prestigious university in Hong Kong, consistently ranked among the world’s top 30. Known for excellence in medicine, law, and business, HKU fosters a truly international learning environment and strong research collaborations with global institutions.',
  },
  {
    name: 'The Chinese University of Hong Kong (CUHK)',
    image: '/images/topcollege/chuk.png',
    description:
      'The Chinese University of Hong Kong (CUHK) blends rich Chinese culture with modern research innovation. It emphasizes bilingual education and offers world-class programs in engineering, business, and social sciences. The scenic campus and academic flexibility make CUHK one of Asia’s most dynamic universities.',
  },
  {
    name: 'The Hong Kong University of Science and Technology (HKUST)',
    image: '/images/topcollege/hktu.png',
    description:
      'HKUST is a global leader in science, technology, and business innovation. Located in Clear Water Bay, it is renowned for its cutting-edge research and entrepreneurial ecosystem. HKUST graduates are highly sought after in global markets for their problem-solving and leadership skills.',
  },
  {
    name: 'City University of Hong Kong (CityU)',
    image: '/images/collegelogo/cu.png',
    description:
      'City University of Hong Kong (CityU) is a rising star in Asia, known for its interdisciplinary focus on data science, business analytics, and creative media. CityU fosters hands-on learning and innovation, preparing students to lead in a rapidly evolving digital world.',
  },
];

export default function StudyInHongKongClient() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/topcollege/chk.png"
          alt="Study in Hong Kong"
          fill
          className="object-cover opacity-20"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Study in Hong Kong
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore Asia’s global education hub blending innovation, culture, and opportunity.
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
        {/* Why Study in Hong Kong */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Hong Kong?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Hong Kong is one of Asia’s most dynamic education destinations, offering a blend of Eastern and Western academic excellence. With globally ranked universities and proximity to major Asian markets, it’s an ideal place to study, research, and grow professionally.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Recognition',
                desc: 'Hong Kong universities consistently rank among the world’s top 50, ensuring international recognition of your degree.',
              },
              {
                title: 'Gateway to Asia',
                desc: 'Located at the crossroads of East and West, Hong Kong offers global exposure and access to thriving business networks.',
              },
              {
                title: 'Innovation & Research',
                desc: 'Universities here emphasize research, technology, and real-world problem-solving, driving innovation across Asia.',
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

        {/* Top Universities */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Top Universities in Hong Kong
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

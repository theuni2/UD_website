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
    name: 'University of Barcelona',
    logo: '/images/collegelogo/s1.png',
    link: 'https://www.ub.edu/',
  },
  {
    name: 'Complutense University of Madrid',
    logo: '/images/collegelogo/s2.png',
    link: 'https://www.ucm.es/',
  },
  {
    name: 'Autonomous University of Barcelona',
    logo: '/images/collegelogo/s3.png',
    link: 'https://www.uab.cat/',
  },
  {
    name: 'University of Valencia',
    logo: '/images/collegelogo/s3.png',
    link: 'https://www.uv.es/',
  },
];

const universitiesdet = [
  {
    name: 'University of Barcelona',
    image: '/images/collegelogo/s1.png',
    description:
      'The University of Barcelona is one of Spain’s most prestigious public universities, offering a wide range of programs in sciences, arts, humanities, business, and social sciences. The university is known for its strong research culture, innovative teaching methods, and vibrant campus life. With a focus on international collaboration, it attracts students from all over the world, providing opportunities for global networking, cultural exchange, and interdisciplinary learning.',
  },
  {
    name: 'Complutense University of Madrid',
    image: '/images/collegelogo/s2.png',
    description:
      'Located in the heart of Spain’s capital, Complutense University of Madrid is one of the country’s oldest and most distinguished universities. It is highly regarded for its programs in arts, social sciences, law, and humanities. The university combines a rich historical legacy with modern research facilities and a diverse international community. Students benefit from a dynamic academic environment, numerous cultural experiences, and strong connections with industries and institutions across Europe.',
  },
  {
    name: 'Autonomous University of Barcelona',
    image: '/images/collegelogo/s3.png',
    description:
      'The Autonomous University of Barcelona is widely recognized for its excellence in science, engineering, and social sciences. The university emphasizes research innovation, interdisciplinary studies, and international engagement. It offers state-of-the-art facilities, collaborative research projects, and a supportive academic environment. Students are encouraged to explore new ideas, develop critical thinking skills, and participate in global networks, making it a leading choice for ambitious learners seeking academic and professional growth.',
  },
  {
    name: 'University of Valencia',
    image: '/images/collegelogo/s3.png',
    description:
      'University of Valencia is one of Spain’s oldest and most respected institutions, known for its strong programs in science, technology, humanities, and arts. It has a long-standing tradition of academic excellence and research innovation, attracting students from around the world. The university offers a vibrant campus life, extensive international exchange programs, and opportunities for practical learning. Its commitment to fostering creativity, critical thinking, and professional development makes it a top choice for students seeking a comprehensive education.',
  },
];


export default function StudyInSpain() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/spain.png"
          alt="Study in Spain"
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
            Study in Spain
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore top universities, rich culture, and world-class education in Spain.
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
        {/* Why Study in Spain */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Spain?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Spain offers high-quality education, diverse cultural experiences, and internationally recognized degrees, making it an attractive destination for students.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Affordable Tuition',
                desc: 'Spanish public universities offer low tuition fees for international students compared to other European countries.',
              },
              {
                title: 'Cultural Diversity',
                desc: 'Study in vibrant cities with rich history, art, and culture, enhancing personal and academic growth.',
              },
              {
                title: 'Global Recognition',
                desc: 'Degrees from top Spanish universities are respected worldwide, opening global career opportunities.',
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
            Top Universities in Spain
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

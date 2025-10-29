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
    name: 'Sorbonne University',
    logo: '/images/collegelogo/f1.png',
    link: 'https://www.sorbonne-universite.fr/',
  },
  {
    name: 'École Polytechnique',
    logo: '/images/collegelogo/f2.png',
    link: 'https://www.polytechnique.edu/en',
  },
  {
    name: 'Université PSL (Paris Sciences & Lettres)',
    logo: '/images/collegelogo/f3.png',
    link: 'https://www.univ-psl.fr/en',
  },
  {
    name: 'Université Paris-Saclay',
    logo: '/images/collegelogo/f4.png',
    link: 'https://www.universite-paris-saclay.fr/en',
  },
];
const universitiesdet = [
  {
    name: 'Sorbonne University',
    image: '/images/collegelogo/f1.png',
    description:
      'Sorbonne University in Paris is one of the oldest and most prestigious universities in the world. It has a rich academic tradition spanning arts, humanities, sciences, and medicine. The university provides an intellectually stimulating environment with state-of-the-art research facilities, highly experienced faculty, and a vibrant international community. Students benefit from interdisciplinary learning opportunities, cultural immersion in the heart of Paris, and a network that spans across Europe and beyond.',
  },
  {
    name: 'École Polytechnique',
    image: '/images/collegelogo/f2.png',
    description:
      'École Polytechnique is a world-renowned French engineering and science institution. Known for its rigorous academic programs, it combines theoretical foundations with practical, hands-on experience. The university emphasizes innovation, entrepreneurship, and leadership development, preparing students to excel in global technology, engineering, and research sectors. Its campus fosters collaboration, critical thinking, and creativity among a diverse student body.',
  },
  {
    name: 'Université PSL (Paris Sciences & Lettres)',
    image: '/images/collegelogo/f3.png',
    description:
      'Université PSL is a leading multidisciplinary research university located in Paris, excelling in science, engineering, humanities, and social sciences. It promotes a culture of academic excellence and innovation, encouraging students to engage in groundbreaking research. PSL provides access to modern laboratories, international partnerships, and a rich cultural and intellectual environment. Students are prepared to become leaders in their fields through a strong emphasis on critical thinking, collaboration, and global exposure.',
  },
  {
    name: 'Université Grenoble Alpes',
    image: '/images/collegelogo/f4.png',
    description:
      'Université Grenoble Alpes is a premier French university recognized for its outstanding programs in science, technology, engineering, and applied research. It offers a dynamic learning environment with cutting-edge facilities and numerous opportunities for innovation and entrepreneurship. Students benefit from interdisciplinary projects, international collaborations, and an inclusive academic community. The university is deeply connected to industry and research networks, providing a strong foundation for future careers in both academia and professional sectors.',
  },
];


export default function StudyInFrance() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/france.png"
          alt="Study in France"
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
            Study in France
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover world-class universities, cultural experiences, and research opportunities in France.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
            {/* <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full shadow-lg transition"> */}
              Apply Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Study in France */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in France?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            France offers high-quality education, rich cultural experiences, and international recognition in fields like engineering, business, arts, and sciences.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'High-Quality Education',
                desc: 'French universities are known for academic rigor and globally recognized degrees.',
              },
              {
                title: 'Affordable Tuition',
                desc: 'Many French public universities offer affordable tuition for international students.',
              },
              {
                title: 'Cultural & International Exposure',
                desc: 'Students enjoy rich cultural experiences and opportunities to connect globally.',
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
            Top Universities in France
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

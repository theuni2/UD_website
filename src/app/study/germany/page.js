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
    name: 'Technical University of Munich (TUM)',
    logo: '/images/collegelogo/g1.png',
    link: 'https://www.tum.de/',
  },
  {
    name: 'Ludwig Maximilian University of Munich (LMU)',
    logo: '/images/collegelogo/g2.png',
    link: 'https://www.lmu.de/',
  },
  {
    name: 'Heidelberg University',
    logo: '/images/collegelogo/g3.png',
    link: 'https://www.uni-heidelberg.de/',
  },
  {
    name: 'Humboldt University of Berlin',
    logo: '/images/collegelogo/g4.png',
    link: 'https://www.hu-berlin.de/',
  },
];

const universitiesdet = [
  {
    name: 'Technical University of Munich (TUM)',
    image: '/images/collegelogo/g1.png',
    description:
      'The Technical University of Munich (TUM) is one of Germany’s most prestigious institutions, consistently ranked among the best in Europe for engineering, computer science, natural sciences, and business management. It is widely recognized for its innovation-driven approach and close collaboration with global industry leaders such as BMW, Siemens, and Google. TUM’s modern campuses, strong research ecosystem, and emphasis on entrepreneurship make it an ideal destination for students aspiring to combine academic excellence with real-world impact.',
  },
  {
    name: 'Ludwig Maximilian University of Munich (LMU)',
    image: '/images/collegelogo/g2.png',
    description:
      'Ludwig Maximilian University of Munich (LMU) stands as one of Europe’s oldest and most distinguished research universities, known for academic rigor and interdisciplinary collaboration. The university offers a wide range of programs in sciences, medicine, law, social sciences, and humanities. LMU fosters a global academic community with a strong focus on critical thinking, cultural understanding, and research innovation. Its historic campus and active student life in the vibrant city of Munich make it a top choice for international scholars.',
  },
  {
    name: 'Heidelberg University',
    image: '/images/collegelogo/g3.png',
    description:
      'Founded in 1386, Heidelberg University is Germany’s oldest university and a beacon of academic tradition combined with cutting-edge research. It is highly regarded for its excellence in medicine, life sciences, physics, and social sciences. Heidelberg promotes a spirit of intellectual curiosity and has produced numerous Nobel laureates and pioneering researchers. The city’s rich cultural heritage, picturesque landscapes, and strong international community make Heidelberg University a truly inspiring environment for global learners.',
  },
  {
    name: 'Humboldt University of Berlin',
    image: '/images/collegelogo/g4.png',
    description:
      'Humboldt University of Berlin is often called the “mother of modern universities” due to its pioneering model that integrates teaching and research. It has played a crucial role in shaping modern higher education across the world. The university excels in humanities, social sciences, and natural sciences, fostering an environment that values intellectual independence and creativity. Located in the heart of Berlin, it offers students a unique mix of academic tradition and cosmopolitan culture, making it one of Germany’s most iconic educational institutions.',
  },
];


export default function StudyInGermany() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/germany.png"
          alt="Study in Germany"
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
            Study in Germany
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore world-class education, innovation, and research excellence at Germany’s top universities.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-black font-bold py-3 px-8 rounded-xl shadow-lg transition">
            {/* <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full shadow-lg transition"> */}
              Apply Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Study in Germany */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Germany?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Germany is home to some of the world’s most prestigious universities, offering tuition-free education, cutting-edge research facilities, and global career prospects.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'No Tuition Fees',
                desc: 'Most public universities in Germany offer free or minimal tuition fees, making it highly affordable for international students.',
              },
              {
                title: 'World-Class Research',
                desc: 'Germany leads in scientific research, innovation, and technology, providing vast opportunities for academic growth.',
              },
              {
                title: 'Strong Global Employability',
                desc: 'Graduates from German universities are highly valued by employers worldwide for their technical and analytical skills.',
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

        {/* Top Universities */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Top Universities in Germany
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

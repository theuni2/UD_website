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
      'ETH Zurich is one of the world’s leading universities for science, technology, and engineering. It is renowned for cutting-edge research, innovation, and academic excellence. The university offers a highly stimulating environment with state-of-the-art laboratories, collaborative projects with global industries, and opportunities for interdisciplinary learning. Students benefit from a vibrant international community and a strong focus on practical problem-solving and entrepreneurial thinking.',
  },
  {
    name: 'University of Zurich',
    image: '/images/collegelogo/sing2.png',
    description:
      'The University of Zurich is Switzerland’s largest and most diverse university, offering a wide range of programs in arts, sciences, law, and business. It is recognized for its strong research culture, international collaborations, and comprehensive academic resources. The university encourages interdisciplinary learning, critical thinking, and active participation in global research networks, making it an ideal place for students seeking a well-rounded education and professional development.',
  },
  {
    name: 'EPFL (École Polytechnique Fédérale de Lausanne)',
    image: '/images/collegelogo/sing3.png',
    description:
      'EPFL is a top-ranked research university in Lausanne, known for its excellence in engineering, technology, and natural sciences. It fosters a dynamic environment for innovation, entrepreneurship, and interdisciplinary research. With a highly international student body and world-class facilities, EPFL provides students with opportunities to engage in cutting-edge projects, collaborate with leading experts, and develop skills that are highly valued in global industries.',
  },
  {
    name: 'University of Geneva',
    image: '/images/collegelogo/sing4.png',
    description:
      'The University of Geneva is internationally recognized for high-quality education in humanities, social sciences, natural sciences, and international relations. It offers a stimulating research environment, a diverse academic community, and numerous opportunities for global engagement. Students benefit from its strong connections with international organizations, practical learning experiences, and a supportive academic culture, preparing them for successful careers in both research and professional fields.',
  },
];


export default function StudyInSwitzerland() {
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
        {/* Why Study in Switzerland */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Switzerland?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Switzerland offers excellent education quality, international recognition, and a multicultural environment, making it ideal for students worldwide.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Top-ranked Universities',
                desc: 'Swiss universities like ETH Zurich and EPFL are among the best globally for science, technology, and engineering.',
              },
              {
                title: 'International Exposure',
                desc: 'Study with students from all over the world in a multilingual and multicultural environment.',
              },
              {
                title: 'Research & Innovation',
                desc: 'Switzerland is known for cutting-edge research, innovative projects, and strong industry-academia connections.',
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

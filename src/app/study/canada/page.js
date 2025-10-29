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
    name: 'University of Toronto',
    logo: '/images/collegelogo/toronto.png',
    link: 'https://www.utoronto.ca/',
  },
  {
    name: 'McGill University',
    logo: '/images/collegelogo/montclair.png',
    link: 'https://www.mcgill.ca/',
  },

  {
    name: 'University of Alberta',
    logo: '/images/collegelogo/ua.png',
    link: 'https://www.ualberta.ca/',
  },
  {
    name: 'University of Waterloo',
    logo: '/images/collegelogo/waterloo.png',
    link: 'https://uwaterloo.ca/',
  },
  {
    name: 'Western University',
    logo: '/images/collegelogo/western.png',
    link: 'https://www.uwo.ca/',
  },

  {
    name: 'Queen’s University',
    logo: '/images/collegelogo/ueen.png',
    link: 'https://www.queensu.ca/',
  },
];

const universitiesdet = [
  {
    name: 'University of Toronto',
    image: '/images/topcollege/c1.png',
    description:
      'The University of Toronto is Canada’s top-ranked university, known for its research excellence and diverse academic community. Located in downtown Toronto, it offers global exposure, strong industry connections, and programs spanning every major field. Its alumni network includes world leaders, innovators, and entrepreneurs shaping the future.',
  },
  {
    name: 'McGill University',
    image: '/images/collegelogo/montclair.png',
    description:
      'McGill University in Montreal is one of the world’s leading research institutions, offering a rich blend of academic tradition and innovation. Known for its multicultural environment and excellence in medicine, engineering, and law, McGill attracts top students from over 150 countries.',
  },

  {
    name: 'University of Alberta',
    image: '/images/topcollege/ualberta.png',
    description:
      'The University of Alberta is renowned for its strength in science, engineering, and energy research. Situated in Edmonton, it promotes innovation through collaboration with government and industry. The university emphasizes sustainability, community engagement, and entrepreneurial leadership.',
  },
  {
    name: 'University of Waterloo',
    image: '/images/topcollege/uw.png',
    description:
      'The University of Waterloo is Canada’s hub for innovation and technology. Famous for its co-op programs and partnerships with global tech giants, Waterloo bridges academia and industry. It’s a top destination for students pursuing engineering, computer science, and entrepreneurship.',
  },
  {
    name: 'Western University',
    image: '/images/topcollege/western.png',
    description:
      'Western University, located in London, Ontario, is celebrated for its strong business, law, and health sciences programs. It combines academic excellence with a vibrant campus culture, emphasizing leadership and global impact.',
  },

  {
    name: 'Queen’s University',
    image: '/images/collegelogo/ueen.png',
    description:
      'Queen’s University, based in Kingston, Ontario, is one of Canada’s oldest and most prestigious institutions. Known for its strong academic culture and vibrant student life, Queen’s produces leaders in business, policy, and innovation.',
  },
];

export default function StudyInCanada() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/topcollege/c1.png"
          alt="Study in Canada"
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
            Study in Canada
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover globally ranked universities, diverse culture, and innovative research opportunities.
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
        {/* Why Study in Canada */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in Canada?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Canada is a global education hub offering affordable tuition, post-study work options, and a safe, multicultural environment. It’s home to globally recognized universities that emphasize innovation and inclusivity.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Affordable & High Quality',
                desc: 'Canadian education offers world-class quality at a lower cost compared to other Western countries.',
              },
              {
                title: 'Post-Study Work Opportunities',
                desc: 'Graduates can gain work experience and even permanent residency through Canada’s friendly immigration policies.',
              },
              {
                title: 'Cultural Diversity',
                desc: 'Experience a welcoming multicultural environment that embraces international students from around the world.',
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
            Top Universities in Canada
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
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

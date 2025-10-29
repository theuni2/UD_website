'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

const schools = [
  {
    name: 'Hwa Chong Institution Boarding School (HCIBS)',
    logo: '/images/topcollege/bs1.png',
    link: 'https://www.hcibs.edu.sg/',
  },
  {
    name: 'United World College of South East Asia (UWCSEA)',
    logo: '/images/topcollege/bs2.png',
    link: 'https://www.uwcsea.edu.sg/',
  },
  {
    name: 'Anglo‑Chinese School (Independent) Boarding / ACS Oldham Hall',
    logo: '/images/topcollege/bs3.png',
    link: 'https://www.acsinternational.edu.sg/',
  },
  {
    name: 'St. Joseph’s Institution International (SJI) Boarding',
    logo: '/images/topcollege/bs4.png',
    link: 'https://www.sji-international.edu.sg/',
  },
];

const schoolDetails = [
  {
    name: 'Hwa Chong Institution Boarding School (HCIBS)',
    image: '/images/topcollege/bs1.png',
    description:
      'Hwa Chong Institution Boarding School (HCIBS) is the residential arm of the prestigious Hwa Chong family of schools in Singapore. Established in 2002, it provides a supportive and well-structured environment for up to 1,000 students from various countries. The school emphasizes academic excellence, leadership development, and multicultural exchange, creating a holistic boarding experience that nurtures both independence and community living.',
  },
  {
    name: 'United World College of South East Asia (UWCSEA)',
    image: '/images/topcollege/bs2.png',
    description:
      'United World College of South East Asia (UWCSEA) is one of the most respected international schools in Singapore, known for its strong values-based education and global outlook. The boarding program accommodates students aged 13 to 18 from over 80 nationalities, fostering a diverse and inclusive community. With a focus on experiential learning, service, and leadership, UWCSEA provides an environment that encourages personal growth and a deep sense of global citizenship.',
  },
  {
    name: 'Anglo-Chinese School (Independent) Boarding / ACS Oldham Hall',
    image: '/images/topcollege/bs3.png',
    description:
      'Anglo-Chinese School (Independent) offers boarding facilities through its renowned Oldham Hall residence, one of Singapore’s oldest and most respected boarding establishments. It caters to students from age 12 onwards, providing modern amenities, dedicated study areas, nutritious meals, and structured routines that balance academics, character development, and recreation. The nurturing environment helps students build discipline, responsibility, and lifelong friendships.',
  },
  {
    name: 'St. Joseph’s Institution International Boarding',
    image: '/images/topcollege/bs4.png',
    description:
      'St. Joseph’s Institution International offers a high-quality boarding experience through St. Andrew’s Hall, which accommodates around 600 students. The school provides a caring and structured environment that combines academic rigor with holistic education. Boarders follow the IGCSE and IB curriculum while benefiting from strong pastoral care, co-curricular activities, and opportunities for leadership and community involvement, making it an ideal setting for personal and academic growth.',
  },
];

export default function BoardingSchoolsSingapore() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
      {/* <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-teal-700 to-green-700 flex items-center justify-center overflow-hidden"> */}
        <Image
          src="/images/singapore_boarding_hero.png"
          alt="Boarding Schools Singapore"
          fill
          className="object-cover rounde-xl opacity-20"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Boarding Schools in Singapore
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Discover top boarding programmes in Singapore offering global curricula, world-class facilities and vibrant student life.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
              Enquire Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Choose Singapore Boarding */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Boarding in Singapore?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Singapore offers a combination of academic excellence, safe and modern boarding facilities, multicultural exposure, and globally recognised programmes — making it an excellent choice for boarding students abroad.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'World-Class Facilities',
                desc: 'Boarding houses with dedicated study zones, sports, structured supervision, full meal plans and global student communities.',
              },
              {
                title: 'Global Curriculum & Recognition',
                desc: 'Schools offering IB Diploma, IGCSE, A-Levels and strong pathways to top universities worldwide.',
              },
              {
                title: 'Safe & Multicultural Environment',
                desc: 'Singapore is a secure city-state with diverse cultures, broad expatriate communities and excellent boarding support for international students.',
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

        {/* Top Boarding Schools */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Top Boarding School Programmes in Singapore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {schools.map((s) => (
              <motion.div
                key={s.name}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer bg-white p-6 rounded-xl shadow-md hover:shadow-2xl flex flex-col items-center transition"
                onClick={() =>
                  setSelected(schoolDetails.find((u) => u.name === s.name))
                }
              >
                <Image
                  src={s.logo}
                  alt={s.name}
                  width={100}
                  height={100}
                  className="mb-4 object-contain rounded-xl"
                />
                <h3 className="text-lg font-semibold text-center text-black">
                  {s.name}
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

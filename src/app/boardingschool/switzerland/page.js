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
    name: 'Institut Le Rosey',
    logo: '/images/collegelogo/sws1.png',
    link: 'https://www.rosey.ch/',
  },
  {
    name: 'Aiglon College',
    logo: '/images/collegelogo/sws2.png',
    link: 'https://www.aiglon.ch/',
  },
  {
    name: 'Lyceum Alpinum Zuoz',
    logo: '/images/collegelogo/sws3.png',
    link: 'https://www.lyceum-alpinum.ch/',
  },
  {
    name: 'TASIS The American School in Switzerland',
    logo: '/images/collegelogo/sws4.png',
    link: 'https://www.tasis.ch/',
  },
];

const schoolDetails = [
  {
    name: 'Institut Le Rosey',
    image: '/images/collegelogo/sws1.png',
    description:
      'Institut Le Rosey, often called “The School of Kings,” is one of the world’s most prestigious boarding schools. Founded in 1880, it offers an exceptional bilingual education in French and English across two stunning campuses — Rolle in summer and Gstaad in winter. With elite academic programs, skiing as part of the curriculum, and a global network of alumni, Le Rosey provides a truly unparalleled Swiss boarding experience that balances tradition, excellence, and innovation.',
  },
  {
    name: 'Aiglon College',
    image: '/images/collegelogo/sws2.png',
    description:
      'Aiglon College, founded in 1949, combines the best of British boarding traditions with the adventurous spirit of the Swiss Alps. Located in Villars-sur-Ollon, the school emphasizes leadership, moral courage, and community living. Its holistic approach integrates academics, mountain expeditions, and personal development, offering the IB Diploma and IGCSE curriculum. Aiglon’s vibrant international community and focus on balance make it one of Europe’s most inspiring educational environments.',
  },
  {
    name: 'Lyceum Alpinum Zuoz',
    image: '/images/collegelogo/sws3.png',
    description:
      'Nestled in the Engadin valley, Lyceum Alpinum Zuoz is renowned for its academic excellence and deep-rooted values of respect, responsibility, and open-mindedness. Founded in 1904, it offers IB, Swiss Matura, and German Abitur programs, welcoming students from over 30 nations. The school provides modern facilities, top-tier sports, and a family-like atmosphere, all set amidst breathtaking alpine surroundings — fostering both intellectual and personal growth.',
  },
  {
    name: 'The American School in Switzerland',
    image: '/images/collegelogo/sws4.png',
    description:
      'Founded in 1956 by M. Crist Fleming, TASIS is the oldest American boarding school in Europe. Situated in Lugano, it combines a rich liberal arts education with strong international values. The school offers AP and IB programs, extensive arts, travel programs across Europe, and community service opportunities. TASIS inspires students to become global citizens who value culture, leadership, and lifelong learning in a truly cosmopolitan Swiss setting.',
  },
];

export default function BoardingSchoolsSwitzerland() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-800 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/switzerland_boarding_hero.png"
          alt="Boarding Schools Switzerland"
          fill
          className="object-cover rounded-xl opacity-25"
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Boarding Schools in Switzerland
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore Switzerland’s most elite boarding schools — where tradition meets innovation and learning thrives amidst the Alps.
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
        {/* Why Choose Switzerland Boarding */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Boarding in Switzerland?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Switzerland’s boarding schools are known for their academic rigor, cultural diversity, and breathtaking natural surroundings. With world-class education systems and an emphasis on character, leadership, and multilingual learning, Swiss boarding offers an unmatched global experience.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Elite Education Standards',
                desc: 'Swiss boarding schools rank among the best globally, offering IB, A-Levels, and bilingual programs that open doors to top universities worldwide.',
              },
              {
                title: 'Safe & Scenic Environment',
                desc: 'Set amidst pristine alpine landscapes, Switzerland provides a safe, peaceful, and healthy environment ideal for academic and personal development.',
              },
              {
                title: 'Cultural Diversity & Global Networks',
                desc: 'With students from over 60 nationalities, Swiss boarding promotes cross-cultural understanding, global citizenship, and lifelong friendships.',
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
            Top Boarding School Programmes in Switzerland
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

      {/* Modal for School Details */}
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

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
    name: 'Eton College',
    logo: '/images/topcollege/ukb1.png',
    link: 'https://www.etoncollege.com/',
  },
  {
    name: 'Harrow School',
    logo: '/images/topcollege/ukb2.png',
    link: 'https://www.harrowschool.org.uk/',
  },
  {
    name: 'Winchester College',
    logo: '/images/topcollege/ukb3.png',
    link: 'https://www.winchestercollege.org/',
  },
  {
    name: 'Cheltenham Ladies’ College',
    logo: '/images/topcollege/ukb4.png',
    link: 'https://www.cheltladiescollege.org/',
  },
];

const schoolDetails = [
  {
    name: 'Eton College',
    image: '/images/topcollege/ukb1.png',
    description:
      'Founded in 1440 by King Henry VI, Eton College stands as one of the world’s most prestigious boarding schools. It is renowned for academic excellence, character development, and a strong tradition of leadership. Eton’s distinguished alumni include British Prime Ministers, global leaders, and pioneers in every field. With an inspiring learning environment and a wide range of co-curricular opportunities, Eton nurtures intellect, confidence, and lifelong values.',
  },
  {
    name: 'Harrow School',
    image: '/images/topcollege/ukb2.png',
    description:
      'Established in 1572, Harrow School is celebrated for its heritage, academic distinction, and commitment to holistic education. The school focuses on intellectual curiosity, moral integrity, and physical well-being, creating an environment that encourages personal growth and leadership. Its vibrant boarding community, steeped in tradition, provides students with a strong sense of belonging and purpose.',
  },
  {
    name: 'Winchester College',
    image: '/images/topcollege/ukb3.png',
    description:
      'Founded in 1382, Winchester College is one of England’s oldest and most respected schools, combining deep-rooted traditions with a forward-thinking academic approach. The school’s rigorous curriculum and strong tutorial system prepare students for top global universities, including Oxford, Cambridge, and Ivy League institutions. Winchester fosters creativity, independence, and a lifelong love of learning within a close-knit community.',
  },
  {
    name: 'Cheltenham Ladies’ College',
    image: '/images/topcollege/ukb4.png',
    description:
      'Established in 1853, Cheltenham Ladies’ College is internationally recognized for empowering young women through exceptional education. The college promotes intellectual curiosity, confidence, and leadership, with a strong emphasis on academic excellence and personal development. With outstanding facilities and a proven record of success in university placements worldwide, it remains one of the UK’s leading boarding schools for girls.',
  },
];


export default function BoardingSchoolsUK() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
      {/* <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-indigo-800 to-blue-700 flex items-center justify-center overflow-hidden"> */}
        <Image
          src="/images/uk_boarding_hero.png"
          alt="UK Boarding Schools"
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
            Boarding Schools in the United Kingdom
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore the world’s finest boarding schools offering academic excellence and timeless tradition.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
            {/* <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition"> */}
              Enquire Now
            </button>
          </a>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
        {/* Why Study in UK Boarding Schools */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Choose Boarding Schools in the UK?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The United Kingdom is home to some of the oldest and most prestigious boarding schools in the world.
            With an unparalleled academic reputation, holistic development approach, and diverse global community,
            studying in a UK boarding school provides the perfect foundation for top university admissions and
            lifelong success.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Academic Excellence',
                desc: 'UK boarding schools consistently achieve top results in A-levels, GCSEs, and IB, ensuring strong preparation for elite universities worldwide.',
              },
              {
                title: 'Holistic Development',
                desc: 'Beyond academics, UK schools focus on sports, arts, debate, and leadership fostering confidence and character.',
              },
              {
                title: 'Global Pathways',
                desc: 'Graduates from UK boarding schools gain entry into leading institutions such as Oxford, Cambridge, LSE, Harvard, and MIT.',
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
            Top Boarding Schools in the United Kingdom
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

      {/* Modal */}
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

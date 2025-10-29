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
    name: 'University of Oxford',
    logo: '/images/collegelogo/oxford.png',
    link: 'https://www.ox.ac.uk/',
  },
  {
    name: 'University of Cambridge',
    logo: '/images/collegelogo/uc.png',
    link: 'https://www.cam.ac.uk/',
  },
  {
    name: 'Imperial College London',
    logo: '/images/collegelogo/icl.png',
    link: 'https://www.imperial.ac.uk/',
  },
  {
    name: 'London School of Economics (LSE)',
    logo: '/images/collegelogo/lse.png',
    link: 'https://www.lse.ac.uk/',
  },
  {
    name: 'University College London (UCL)',
    logo: '/images/collegelogo/ucl.png',
    link: 'https://www.ucl.ac.uk/',
  },
  {
    name: 'University of Edinburgh',
    logo: '/images/collegelogo/edenberg.png',
    link: 'https://www.ed.ac.uk/',
  },
];

const universitiesdet = [
  {
    name: 'University of Oxford',
    image: '/images/collegelogo/oxford.png',
    description:
      'Founded in the 12th century, the University of Oxford is one of the world’s most prestigious institutions. Known for its tutorial system and historic colleges, Oxford leads globally in humanities, sciences, and social sciences. Its alumni include Nobel laureates, world leaders, and innovators.',
  },
  {
    name: 'University of Cambridge',
    image:  '/images/collegelogo/uc.png',
    description:
      'The University of Cambridge combines academic excellence with groundbreaking research. With a strong focus on science, engineering, and the arts, Cambridge offers a collaborative environment and a tradition of producing global pioneers across disciplines.',
  },
  {
    name: 'Imperial College London',
    image:  '/images/collegelogo/icl.png',
    description:
      'Imperial College London is a science and technology powerhouse, ranked among the top 10 universities globally. It emphasizes innovation, research, and entrepreneurship, attracting students keen on solving the world’s toughest challenges.',
  },
  {
    name: 'London School of Economics (LSE)',
    image:  '/images/collegelogo/lse.png',
    description:
      'The London School of Economics and Political Science (LSE) is a world leader in social sciences, economics, and public policy. Its vibrant London location and influential alumni network make it a top choice for aspiring economists and policymakers.',
  },
  {
    name: 'University College London (UCL)',
    image: '/images/collegelogo/ucl.png',
    description:
      'UCL is a multidisciplinary university known for its progressive spirit and strong research focus. It ranks among the world’s best for architecture, psychology, law, and life sciences. UCL’s diverse community encourages innovation and critical thinking.',
  },
  {
    name: 'University of Edinburgh',
    image: '/images/collegelogo/edenberg.png',
    description:
      'The University of Edinburgh is Scotland’s oldest university and a global leader in research and teaching. It excels in informatics, medicine, and business, fostering a strong sense of creativity and academic freedom among its students.',
  },
];

export default function StudyInUK() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/collegelogo/lse.png"
          alt="Study in the UK"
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
            Study in the United Kingdom
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore the world’s top universities and diverse academic culture in the UK.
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
        {/* Why Study in the UK */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in the UK?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The UK is home to some of the oldest and most respected universities in the world.
            With a strong reputation for academic excellence, diverse culture, and global career opportunities,
            studying in the UK prepares you for success anywhere in the world.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'World-Class Education',
                desc: 'UK universities are globally recognized for academic rigor and cutting-edge research.',
              },
              {
                title: 'Cultural Diversity',
                desc: 'The UK welcomes students from over 180 countries, fostering global friendships and perspectives.',
              },
              {
                title: 'Career Opportunities',
                desc: 'With strong industry ties and post-study work options, the UK is ideal for launching international careers.',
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
            Top Universities in the UK
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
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

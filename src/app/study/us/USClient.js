'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

const universities = [
  { name: 'Harvard University', logo: '/images/collegelogo/harvard.png', link: 'https://www.harvard.edu/' },
  { name: 'Columbia University', logo: '/images/collegelogo/columbia.png', link: 'https://www.columbia.edu/' },
  { name: 'New York University', logo: '/images/collegelogo/nyulogo.png', link: 'https://www.nyu.edu/' },
  { name: 'University of Maryland', logo: '/images/collegelogo/universityofmaryland.png', link: 'https://www.umd.edu/' },
  { name: 'Boston University', logo: '/images/collegelogo/bostonlogo.png', link: 'https://www.bu.edu/' },
  { name: 'Stanford University', logo: '/images/collegelogo/stanford.png', link: 'https://www.stanford.edu/' },
  { name: 'University of California, Berkeley', logo: '/images/collegelogo/berkeley.png', link: 'https://www.berkeley.edu/' },
  { name: 'Massachusetts Institute of Technology (MIT)', logo: '/images/collegelogo/mit.png', link: 'https://www.mit.edu/' },
];

const universitiesdet = [
  {
    name: 'Harvard University',
    image: '/images/topcollege/harvard.png',
    description:
      'Harvard University, founded in 1636, stands as a symbol of academic excellence and innovation. It offers a rich legacy of research across arts, sciences, technology, and business.',
  },
  {
    name: 'Columbia University',
    image: '/images/topcollege/columbia.png',
    description:
      'Located in New York City, Columbia University is renowned for its Core Curriculum, pioneering research, and global leadership in journalism, law, and business.',
  },
  {
    name: 'Stanford University',
    image: '/images/collegelogo/stanford.png',
    description:
      'Situated in Silicon Valley, Stanford is world-famous for engineering, computer science, entrepreneurship, and groundbreaking research.',
  },
  {
    name: 'Massachusetts Institute of Technology (MIT)',
    image: '/images/collegelogo/mit.png',
    description:
      'MIT is a global leader in science, technology, robotics, and quantitative innovation with an unparalleled academic reputation.',
  },
];

export default function StudyInUSClient() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/topcollege/us.png"
          alt="Study in the USA"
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
            Study in the USA
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Unlock world-class education, research opportunities, and global career pathways in America.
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
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in the US?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The United States is home to the world’s leading universities, offering unparalleled academic flexibility, cutting-edge research funding, OPT work authorizations, and global career networking.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Academic Excellence',
                desc: 'Home to Ivy League and top global institutions recognized for groundbreaking research and elite faculty.',
              },
              {
                title: 'Flexible Curriculum',
                desc: 'Explore diverse majors and minors before declaring your focus, fostering well-rounded intellectual growth.',
              },
              {
                title: 'OPT Work Opportunities',
                desc: 'STEM-designated programs offer up to 3 years of Optional Practical Training (OPT) work authorization post-graduation.',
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

        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
            Top Universities in the USA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {universities.map((uni) => (
              <motion.div
                key={uni.name}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer bg-white p-6 rounded-xl shadow-md hover:shadow-2xl flex flex-col items-center transition"
                onClick={() =>
                  setSelected(universitiesdet.find((u) => u.name === uni.name) || { name: uni.name, image: uni.logo, description: `${uni.name} is a premier US institution offering world-class academic programs.` })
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

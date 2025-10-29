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
    name: 'Tsinghua University',
    logo: '/images/collegelogo/china1.png',
    link: 'https://www.tsinghua.edu.cn/',
  },
  {
    name: 'Peking University',
    logo: '/images/collegelogo/c2.png',
    link: 'https://english.pku.edu.cn/',
  },
  {
    name: 'Fudan University',
    logo: '/images/collegelogo/c3.png',
    link: 'https://www.fudan.edu.cn/en/',
  },
  {
    name: 'Shanghai Jiao Tong University',
    logo: '/images/collegelogo/c4.png',
    link: 'https://en.sjtu.edu.cn/',
  },
  {
    name: 'Zhejiang University',
    logo: '/images/collegelogo/c5.png',
    link: 'https://www.zju.edu.cn/english/',
  },
  {
    name: 'University of Science and Technology of China',
    logo: '/images/collegelogo/c6.png',
    link: 'https://en.ustc.edu.cn/',
  },
  {
    name: 'Nanjing University',
    logo: '/images/collegelogo/c7.png',
    link: 'https://www.nju.edu.cn/EN/',
  },
  {
    name: 'Wuhan University',
    logo: '/images/collegelogo/c8.png',
    link: 'https://en.whu.edu.cn/',
  },
];

const universitiesdet = [
  {
    name: 'Tsinghua University',
    image: '/images/collegelogo/china1.png',
    description:
      'Tsinghua University, located in Beijing, stands as one of the most prestigious institutions in China and the world. It is particularly renowned for its exceptional programs in engineering, computer science, architecture, and business. The university fosters a culture of innovation, research excellence, and global collaboration, attracting some of the brightest minds from across the globe. Its alumni include leading entrepreneurs, scientists, and policymakers shaping modern China.',
  },
  {
    name: 'Peking University',
    image: '/images/collegelogo/c2.png',
    description:
      'Peking University, also based in Beijing, is a leading institution recognized for its deep academic heritage and strong emphasis on liberal arts and research. It is especially respected for programs in economics, humanities, law, and natural sciences. The university’s picturesque campus, featuring traditional Chinese architecture, provides a perfect blend of culture and modern education, making it a dream destination for students passionate about intellectual growth and discovery.',
  },
  {
    name: 'Fudan University',
    image: '/images/collegelogo/c3.png',
    description:
      'Located in the heart of Shanghai, Fudan University is a top-tier research institution known for its vibrant academic environment and international outlook. It excels in business, international relations, medical sciences, and communication studies. Fudan places strong emphasis on interdisciplinary learning and global exposure, preparing students to become future leaders capable of addressing global challenges with innovation and integrity.',
  },
  {
    name: 'Shanghai Jiao Tong University',
    image: '/images/collegelogo/c4.png',
    description:
      'Shanghai Jiao Tong University, one of the oldest and most respected universities in China, is celebrated for its excellence in engineering, technology, and management studies. The university has made significant contributions to China’s scientific and industrial development through advanced research and innovation. With numerous international collaborations and research partnerships, SJTU provides students with world-class education and opportunities to explore emerging technologies.',
  },
  {
    name: 'Zhejiang University',
    image: '/images/collegelogo/c5.png',
    description:
      'Zhejiang University, located in the scenic city of Hangzhou, is a leading research-driven university committed to excellence in science, engineering, and innovation. It offers a diverse range of programs and encourages interdisciplinary collaboration across various fields. Known for its entrepreneurial spirit, Zhejiang University has become a hub for cutting-edge research, nurturing future scientists, technologists, and innovators who drive sustainable progress.',
  },
  {
    name: 'University of Science and Technology of China',
    image: '/images/collegelogo/c6.png',
    description:
      'The University of Science and Technology of China (USTC) is renowned for its rigorous academic programs and pioneering research in physics, chemistry, artificial intelligence, and quantum science. Founded with the goal of advancing China’s scientific and technological development, USTC has built a global reputation for producing world-class researchers and innovators. Its strong emphasis on critical thinking and scientific inquiry attracts top students nationwide.',
  },
  {
    name: 'Nanjing University',
    image: '/images/collegelogo/c7.png',
    description:
      'Nanjing University, with a rich history dating back to the early 20th century, is one of China’s oldest and most respected institutions. It excels in environmental sciences, engineering, and social sciences, fostering a balance between tradition and modern innovation. The university is known for cultivating open-minded thinkers who contribute to research, sustainability, and cultural development at both national and international levels.',
  },
  {
    name: 'Wuhan University',
    image: '/images/collegelogo/c8.png',
    description:
      'Wuhan University is celebrated for its beautiful campus and vibrant academic culture. It offers leading programs in geosciences, law, medicine, and engineering, and is known for promoting international exchange and research collaboration. With its strong focus on interdisciplinary learning and innovation, Wuhan University continues to nurture students who are globally competent and committed to making a meaningful societal impact.',
  },
];


export default function StudyInChina() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/collegelogo/c5.png"
          alt="Study in China"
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
            Study in China
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore China’s world-class universities, ancient culture, and cutting-edge innovation.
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
        {/* Why Study in China */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in China?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            China offers a unique blend of ancient traditions and cutting-edge innovation. With globally ranked universities, affordable education, and growing international exposure, it has become one of the most popular study destinations in Asia.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'World-Class Universities',
                desc: 'Chinese universities like Tsinghua and Peking consistently rank among the world’s top 20. ',
              },
              {
                title: 'Affordable & Quality Education',
                desc: 'Compared to Western countries, China offers affordable tuition with high-quality infrastructure and faculty.',
              },
              {
                title: 'Cultural & Economic Powerhouse',
                desc: 'Students experience one of the world’s most vibrant cultures and fastest-growing economies.',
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
            Top Universities in China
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

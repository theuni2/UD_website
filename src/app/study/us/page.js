// 'use client';

// import { PT_Serif } from 'next/font/google';
// import Image from 'next/image';
// import Nav from '@/app/component/nav';
// import Footer from '@/app/component/footer';

// const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

// const universities = [
//  {
//   name: 'Harvard University',
//   logo: '/images/collegelogo/harvard.png',
//   link: 'https://www.harvard.edu/',
// },
// {
//   name: 'Columbia University',
//   logo: '/images/collegelogo/columbia.png',
//   link: 'https://www.columbia.edu/',
// },
// {
//   name: 'New York University',
//   logo: '/images/collegelogo/nyulogo.png',
//   link: 'https://www.nyu.edu/',
// },
// {
//   name: 'University of Maryland',
//   logo: '/images/collegelogo/universityofmaryland.png',
//   link: 'https://www.umd.edu/',
// },
// // {
// //   name: 'Temple University',
// //   logo: '/images/collegelogo/templeuniversity.png',
// //   link: 'https://www.temple.edu/',
// // },
// {
//   name: 'Boston University',
//   logo: '/images/collegelogo/bostonlogo.png',
//   link: 'https://www.bu.edu/',
// },
// {
//   name: 'Stanford University',
//   logo: '/images/collegelogo/stanford.png',
//   link: 'https://www.stanford.edu/',
// },
// {
//   name: 'University of California, Berkeley',
//   logo: '/images/collegelogo/uc.png',
//   link: 'https://www.berkeley.edu/',
// },
// {
//   name: 'Princeton University',
//   logo: '/images/collegelogo/princeton.png',
//   link: 'https://www.princeton.edu/',
// },
// ]

// export const universities = [
//   {
//     name: "Harvard University",
//     image: "https://upload.wikimedia.org/wikipedia/en/2/29/Harvard_shield_wreath.svg",
//     description:
//       "Founded in 1636, Harvard University is the oldest institution of higher education in the United States. It is globally recognized for its excellence in teaching, research, and innovation across diverse disciplines.",
//   },
//   {
//     name: "Columbia University",
//     image: "https://upload.wikimedia.org/wikipedia/en/e/e9/Columbia_University_shield.svg",
//     description:
//       "Located in New York City, Columbia University is a world-renowned Ivy League institution known for its research excellence, urban engagement, and vibrant academic community.",
//   },
//   {
//     name: "New York University",
//     image: "https://upload.wikimedia.org/wikipedia/en/6/6d/New_York_University_Seal.svg",
//     description:
//       "New York University (NYU) is a private research university based in Manhattan. Known for its global campuses and diverse student body, NYU fosters creativity, innovation, and leadership.",
//   },
//   {
//     name: "University of Maryland",
//     image: "https://upload.wikimedia.org/wikipedia/en/6/6a/University_of_Maryland_seal.svg",
//     description:
//       "The University of Maryland, College Park, is a leading public research university known for its strong programs in engineering, business, and computer science.",
//   },
//   {
//     name: "Temple University",
//     image: "https://upload.wikimedia.org/wikipedia/en/1/1f/Temple_T_logo.svg",
//     description:
//       "Temple University, located in Philadelphia, is a top public research university recognized for its commitment to academic excellence, diversity, and community impact.",
//   },
//   {
//     name: "Boston University",
//     image: "https://upload.wikimedia.org/wikipedia/en/0/04/Boston_University_Terriers_logo.svg",
//     description:
//       "Boston University is a major global research university offering a wide range of programs in sciences, arts, and humanities, and is located in the heart of Boston, Massachusetts.",
//   },
//   {
//     name: "Stanford University",
//     image: "https://upload.wikimedia.org/wikipedia/en/b/b7/Stanford_University_seal_2003.svg",
//     description:
//       "Stanford University, located in Silicon Valley, is one of the world’s leading research institutions, known for fostering innovation and entrepreneurship.",
//   },
//   {
//     name: "University of California, Berkeley",
//     image: "https://upload.wikimedia.org/wikipedia/commons/1/1a/UC_Berkeley_seal.svg",
//     description:
//       "UC Berkeley is a top public university known for its excellence in research, public service, and progressive academic environment.",
//   },
//   {
//     name: "Princeton University",
//     image: "https://upload.wikimedia.org/wikipedia/en/7/7e/Princeton_shield.svg",
//     description:
//       "Princeton University, established in 1746, is an Ivy League university dedicated to academic excellence, research, and a close-knit campus experience.",
//   },
// ];


// export default function StudyInUSA() {
//   return (
//     <div className={`bg-gray-50 ${ptSerif.className}`}>
//       <Nav />

//       {/* Hero Section */}
//       <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center">
//         <Image
//           src="/images/us.png"
//           alt="Study in USA"
//           fill
//           className="object-cover opacity-20"
//         />
//         <div className="absolute text-center px-6 md:px-12">
//           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
//             Study in the USA
//           </h1>
//           <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
//             Explore top universities, courses, and life-changing opportunities abroad.
//           </p>
//           <a href="/contact">
//             <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
//               Apply Now
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Content Section */}
//       <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-16">

//         {/* Why Study in US */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Why Study in the US?</h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             The United States is a top destination for international students, offering world-class education, research opportunities, and global career recognition.
//           </p>
//           <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <li className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
//               <h3 className="font-semibold text-xl mb-2 text-black">Global Recognition</h3>
//               <p className="text-gray-600">
//                 Degrees are recognized worldwide, giving students access to over 5,000 universities and colleges.
//               </p>
//             </li>
//             <li className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
//               <h3 className="font-semibold text-xl mb-2 text-black">Research Opportunities</h3>
//               <p className="text-gray-600">
//                 Advanced infrastructure and innovation labs for cutting-edge research and practical learning.
//               </p>
//             </li>
//             <li className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
//               <h3 className="font-semibold text-xl mb-2 text-black">Cultural Exposure</h3>
//               <p className="text-gray-600">
//                 Study in vibrant cities and experience cultural diversity while building a global network.
//               </p>
//             </li>
//           </ul>
//         </section>

//         {/* Popular Cities */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Popular Cities</h2>
//           <div className="flex flex-wrap gap-4">
//             {['Boston', 'New York', 'San Francisco', 'Los Angeles', 'Washington DC', 'Philadelphia', 'San Diego'].map(city => (
//               <span key={city} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
//                 {city}
//               </span>
//             ))}
//           </div>
//         </section>

//         {/* Top Universities */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Top Universities</h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {universities.map((uni) => (
//               <a
//                 key={uni.name}
//                 href={uni.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="bg-white p-6 rounded-xl shadow hover:shadow-2xl transition flex flex-col items-center"
//               >
//                 <Image
//                   src={uni.logo}
//                   alt={uni.name}
//                   width={120}
//                   height={120}
//                   className="mb-4 object-contain"
//                 />
//                 <h3 className="text-lg font-semibold text-black text-center">{uni.name}</h3>
//               </a>
//             ))}
//           </div>
//         </section>

//         {/* About USA */}
//         <section className="space-y-4">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">About the United States</h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             The United States is a federal republic in North America, known for its high-quality education system, diverse culture, and vibrant cities. Studying in the US provides international students with excellent career opportunities, exposure to innovation, and globally recognized degrees.
//           </p>
//         </section>
//       </div>

//       <Footer />
//     </div>
//   );
// }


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
    name: 'Harvard University',
    logo: '/images/collegelogo/harvard.png',
    link: 'https://www.harvard.edu/',
  },
  {
    name: 'Columbia University',
    logo: '/images/collegelogo/columbia.png',
    link: 'https://www.columbia.edu/',
  },
  {
    name: 'New York University',
    logo: '/images/collegelogo/nyulogo.png',
    link: 'https://www.nyu.edu/',
  },
  {
    name: 'University of Maryland',
    logo: '/images/collegelogo/universityofmaryland.png',
    link: 'https://www.umd.edu/',
  },
  {
    name: 'Boston University',
    logo: '/images/collegelogo/bostonlogo.png',
    link: 'https://www.bu.edu/',
  },
  {
    name: 'Stanford University',
    logo: '/images/collegelogo/stanford.png',
    link: 'https://www.stanford.edu/',
  },
  {
    name: 'University of California, Berkeley',
    logo: '/images/collegelogo/uc.png',
    link: 'https://www.berkeley.edu/',
  },
  {
    name: 'Princeton University',
    logo: '/images/collegelogo/princeton.png',
    link: 'https://www.princeton.edu/',
  },
];

const universitiesdet = [
  {
    name: "Harvard University",
    image: "/images/ustopcollege/harvard.png",
    description:
      "Harvard University, founded in 1636, stands as a symbol of academic excellence and innovation. It offers a rich legacy of research across arts, sciences, technology, and business. The university fosters leadership and critical thinking, with world-class faculty and global alumni shaping industries worldwide. Students thrive in an intellectually vibrant environment that values diversity, innovation, and real-world impact.",
  },
  {
    name: "Columbia University",
    image: "/images/ustopcollege/cu.png",
    description:
      "Located in the heart of New York City, Columbia University merges academic rigor with cultural diversity. As an Ivy League institution, it leads in fields like journalism, law, engineering, and the humanities. Its close ties to industry and media make it a hub for innovation and policy-making. Columbia students experience an education that empowers them to influence global change.",
  },
  {
    name: "New York University",
    image: "/images/ustopcollege/nyu.png",
    description:
      "New York University (NYU) is one of the largest private universities in the U.S., offering a dynamic global education. With campuses in Abu Dhabi and Shanghai, NYU connects students across continents. Known for programs in film, business, law, and technology, it prepares leaders who blend creativity with entrepreneurship. Life at NYU reflects the energy and ambition of New York City itself.",
  },
  {
    name: "University of Maryland",
    image: "/images/ustopcollege/um.png",
    description:
      "The University of Maryland is a leading public research university focused on engineering, computer science, and innovation. Its proximity to Washington, D.C. offers exceptional opportunities in public policy, research, and technology partnerships. The campus promotes diversity, sustainability, and entrepreneurial growth, making it a powerhouse for modern education.",
  },
  {
    name: "Boston University",
    image: "/images/ustopcollege/bu.png",
    description:
      "Boston University is a global research institution located in one of America’s most historic academic cities. With strong programs in medicine, communications, business, and technology, BU fosters a culture of curiosity and collaboration. Students benefit from vibrant urban experiences and a commitment to innovation and inclusivity.",
  },
  {
    name: "Stanford University",
    image: "/images/ustopcollege/stanford.png",
    description:
      "Stanford University, located in the heart of Silicon Valley, is synonymous with innovation and entrepreneurship. It is home to Nobel laureates, startup founders, and world-changing researchers. Stanford encourages interdisciplinary exploration, blending science, arts, and technology to shape a sustainable, connected future.",
  },
  {
    name: "University of California, Berkeley",
    image: "/images/ustopcollege/ucb.png",
    description:
      "UC Berkeley is a globally recognized public university known for academic excellence, social impact, and diversity. It has pioneered advancements in engineering, computer science, and environmental studies. With its activist spirit and inclusive culture, Berkeley shapes generations of changemakers and innovators.",
  },
  {
    name: "Princeton University",
    image: "/images/ustopcollege/princeton.png",
    description:
      "Princeton University blends a historic legacy with cutting-edge research. Known for its small class sizes and personalized mentorship, Princeton fosters a culture of intellectual curiosity. The campus emphasizes ethics, leadership, and global citizenship, producing leaders who shape thought, policy, and discovery worldwide.",
  },
];

export default function StudyInUSA() {
  const [selected, setSelected] = useState(null);

  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/us.png"
          alt="Study in USA"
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
            Study in the USA
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Explore top universities, world-class education, and endless career opportunities.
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
        {/* Why Study in US */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study in the US?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The United States offers unmatched education quality, world-class faculty, and innovation-driven environments that prepare students for global success.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Recognition',
                desc: 'Degrees from U.S. universities are respected worldwide, opening doors to top global careers.',
              },
              {
                title: 'Research Excellence',
                desc: 'Home to Nobel laureates and breakthrough research, U.S. universities offer real innovation labs and mentorship.',
              },
              {
                title: 'Cultural Experience',
                desc: 'Study in vibrant, diverse cities that foster personal growth and lifelong global connections.',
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
            Top Universities in the USA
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

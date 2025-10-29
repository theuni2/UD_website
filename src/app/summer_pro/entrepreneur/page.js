// 'use client';

// import { useState } from 'react';
// import { PT_Serif } from 'next/font/google';
// import Image from 'next/image';
// import { motion } from 'framer-motion';
// import Nav from '@/app/component/nav';
// import Footer from '@/app/component/footer';

// const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

// export default function EntrepreneurshipSummerCourse() {
//   return (
//     <div className={`bg-gray-50 ${ptSerif.className}`}>
//       <Nav />

//       {/* Hero Section */}
//           <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
//         <Image
//           src="/images/hero/entre.png"
//           alt="Entrepreneurship Summer Course"
//           fill
//           className="object-cover rounded-xl opacity-25"
//         />
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="absolute text-center px-6 md:px-12"
//         >
//           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
//             Entrepreneurship Summer Course
//           </h1>
//           <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
//             Turn your ideas into impactful ventures — join our Entrepreneurship Summer Course abroad and gain hands-on startup experience.
//           </p>
//           <a href="/contact">
//             <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
//               Book Counselling Session
//             </button>
//           </a>
//         </motion.div>
//       </div>

//       {/* Content Section */}
//       <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">
//         {/* Why Take an Entrepreneurship Summer Course */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
//             Why Take an Entrepreneurship Summer Course Abroad?
//           </h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             Entrepreneurship summer programs provide immersive experiences that empower students to understand innovation, leadership, and business creation. You’ll collaborate with peers from around the world, learn from industry experts, and develop your startup ideas into actionable plans.
//           </p>
//           <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {[
//               {
//                 title: 'Global Networking',
//                 desc: 'Meet future founders, mentors, and investors from leading entrepreneurial ecosystems like Silicon Valley and London.',
//               },
//               {
//                 title: 'Hands-on Learning',
//                 desc: 'Work on real startup projects, business model design, and pitch competitions.',
//               },
//               {
//                 title: 'Skill Development',
//                 desc: 'Learn critical skills such as leadership, communication, innovation, and financial planning.',
//               },
//             ].map((item, i) => (
//               <motion.li
//                 key={i}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: i * 0.2 }}
//                 className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
//               >
//                 <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
//                 <p className="text-gray-600">{item.desc}</p>
//               </motion.li>
//             ))}
//           </ul>
//         </section>

//         {/* Acceptance Section */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
//             Getting Acceptance into an Entrepreneurship Summer Program
//           </h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             Admissions for summer entrepreneurship programs are competitive and based on motivation, creativity, and leadership potential. Applicants from diverse academic backgrounds are encouraged to apply.
//           </p>
//           <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
//             <li>Submit academic transcripts or enrollment proof from your current institution.</li>
//             <li>Provide a Statement of Purpose (SOP) expressing entrepreneurial interests.</li>
//             <li>Letters of Recommendation from mentors or faculty (optional but preferred).</li>
//             <li>English proficiency proof (IELTS, TOEFL, or equivalent).</li>
//           </ul>
//         </section>

//         {/* Results of Completing the Summer Course */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
//             Outcomes of the Entrepreneurship Summer Course
//           </h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             Completing an Entrepreneurship Summer Course abroad gives you hands-on startup experience, global exposure, and access to mentorship that can kickstart your entrepreneurial journey.
//           </p>
//           <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {[
//               {
//                 title: 'Practical Experience',
//                 desc: 'Work on real startup challenges and present your ideas to global mentors.',
//               },
//               {
//                 title: 'Startup Readiness',
//                 desc: 'Gain confidence and skills to launch and manage your venture successfully.',
//               },
//               {
//                 title: 'Networking & Recognition',
//                 desc: 'Earn certifications and recommendations from globally recognized universities and accelerators.',
//               },
//             ].map((item, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: i * 0.2 }}
//                 className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
//               >
//                 <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
//                 <p className="text-gray-600">{item.desc}</p>
//               </motion.div>
//             ))}
//           </ul>
//         </section>

//         {/* How UniDiscovery Helps */}
//         <section className="space-y-6">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
//             How UniDiscovery Supports Your Entrepreneurship Journey
//           </h2>
//           <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
//             UniDiscovery helps students find the best Entrepreneurship Summer Courses worldwide. From selecting programs to application and visa guidance, we make sure you’re ready to experience innovation abroad.
//           </p>
//           <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
//             <li>One-on-one counselling for top global summer schools.</li>
//             <li>Application assistance including SOPs and documentation.</li>
//             <li>Guidance for scholarships and financial aid.</li>
//             <li>Comprehensive support for visa and travel preparation.</li>
//           </ul>
//         </section>
//       </div>

//       <Footer />
//     </div>
//   );
// }


'use client';

import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function EntrepreneurshipSummerCourse() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        <Image
          src="/images/hero/entre.png"
          alt="Entrepreneurship Summer Course"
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
            Entrepreneurship Summer Course
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Learn how to turn ideas into impactful ventures with hands-on startup experience and mentorship.
          </p>
          <a href="/contact">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition">
              Book Counselling Session
            </button>
          </a>
        </motion.div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-16 space-y-20">

        {/* Learn How to Build an Idea into an Enterprise */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Learn How to Build an Idea into an Enterprise
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            This Entrepreneurship Summer Course is designed to help students transform ideas into scalable business ventures. You’ll explore innovation, leadership, and startup development through real-world projects and mentorship from industry professionals.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'From Idea to Execution',
                desc: 'Understand every stage of the startup process — from brainstorming ideas to building business models and go-to-market strategies.',
              },
              {
                title: 'Mentorship & Guidance',
                desc: 'Gain insights from global entrepreneurs, venture capitalists, and startup founders.',
              },
              {
                title: 'Real-World Exposure',
                desc: 'Experience international entrepreneurial ecosystems like Silicon Valley, London, and Singapore.',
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

        {/* Who Should Take This Program */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Who Should Take This Program?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            This program is ideal for students and young professionals who aspire to become entrepreneurs or innovators. Whether you have a startup idea or simply want to understand how new businesses are built, this course gives you the foundation you need.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>High school or university students with an interest in innovation and startups.</li>
            <li>Future business leaders who want to understand entrepreneurship fundamentals.</li>
            <li>Students seeking exposure to international startup ecosystems.</li>
            <li>Individuals curious about how ideas turn into sustainable enterprises.</li>
          </ul>
        </section>

        {/* Highlights and Learning */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Highlights and Learning Outcomes
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            The Entrepreneurship Summer Course blends classroom learning with practical experience, helping you gain essential entrepreneurial skills and global exposure.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Startup Simulation Projects',
                desc: 'Work in teams to develop business ideas and present them to investors and mentors.',
              },
              {
                title: 'Leadership & Innovation',
                desc: 'Build confidence, strategic thinking, and creative problem-solving abilities.',
              },
              {
                title: 'Networking Opportunities',
                desc: 'Connect with peers, mentors, and investors from leading innovation hubs worldwide.',
              },
              {
                title: 'Global Certification',
                desc: 'Receive a recognized certificate from top summer schools and universities.',
              },
              {
                title: 'Hands-On Mentorship',
                desc: 'Engage directly with entrepreneurs who have built successful startups.',
              },
              {
                title: 'Business Pitch Development',
                desc: 'Learn to create impactful investor pitches and business presentations.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </ul>
        </section>

     
      </div>

      <Footer />
    </div>
  );
}

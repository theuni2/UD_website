'use client';

import { useState } from 'react';
import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function MedicineAdmissionCounselling() {
  return (
    <div className={`bg-gray-50 ${ptSerif.className}`}>
      <Nav />

      {/* Hero Section */}
          <div className="relative w-full h-[500px] md:h-[600px] bg-gradient-to-r from-blue-700 to-indigo-700 flex items-center justify-center overflow-hidden">
        {/* <Image
          src="/images/medicine_counselling_hero.png"
          alt="Medicine Admission Counselling"
          fill
          className="object-cover rounded-xl opacity-25"
        /> */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute text-center px-6 md:px-12"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
            Medicine Admission Counselling
          </h1>
          <p className="text-lg md:text-2xl text-white mb-6 drop-shadow-md">
            Get expert guidance and end-to-end support for your dream of studying Medicine abroad — from university shortlisting to acceptance.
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
        {/* Why Study Medicine Abroad */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Why Study Medicine Abroad?
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Studying Medicine abroad offers access to globally recognised universities, advanced clinical training, and international exposure.
            Many destinations provide affordable tuition, modern infrastructure, and pathways to global medical practice making it an
            excellent choice for aspiring doctors seeking a world-class education.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Globally Recognised Degrees',
                desc: 'Earn internationally accepted medical qualifications (MBBS/MD) from reputed universities across Europe, Asia, and beyond.',
              },
              {
                title: 'Affordable & Quality Education',
                desc: 'Study in world-class universities at lower tuition costs compared to private medical colleges in India.',
              },
              {
                title: 'International Exposure',
                desc: 'Learn in multicultural environments and train in global healthcare systems — enhancing your career opportunities.',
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

        {/* Acceptance Section */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Getting Acceptance into a Medical School Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            Admission to international medical schools can be competitive, but with the right preparation and guidance, it’s highly achievable.
            Each country and university has different criteria from academic performance to entrance tests and interviews.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>Meet academic eligibility (typically 60–70% in PCB subjects for MBBS/MD).</li>
            <li>Provide English proficiency scores (IELTS, TOEFL, or equivalent).</li>
            <li>Submit essential documents like Statement of Purpose (SOP), LORs, and transcripts.</li>
            <li>Prepare for entrance exams like UCAT, BMAT, or NEET (depending on the destination).</li>
          </ul>
        </section>

        {/* Results of Studying Medicine */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Results of Pursuing Medicine Abroad
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            A degree in Medicine from a globally recognised university opens up a wide range of opportunities. Graduates can pursue
            postgraduate training, clinical practice, or research in multiple countries often with higher global mobility and diverse experience.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Global Recognition',
                desc: 'Medical degrees from accredited universities are accepted by WHO, ECFMG, and NMC.',
              },
              {
                title: 'Career Flexibility',
                desc: 'Graduates can practice in their home country or abroad after clearing licensing exams like USMLE, PLAB, or FMGE.',
              },
              {
                title: 'Long-Term Stability',
                desc: 'Medicine remains one of the most respected and secure careers globally, ensuring long-term financial and professional growth.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-xl mb-2 text-black">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </ul>
        </section>

        {/* How UD Helps */}
        <section className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            How Uni Discovery Guides You Towards a Successful Medical Career
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Uni Discovery, we provide personalized counselling and end-to-end support for your medical journey abroad.
            We make your path to becoming a doctor smooth and successful.
          </p>
          <ul className="list-disc list-inside text-gray-700 text-lg space-y-2">
            <li>One-on-one expert counselling for country and university selection.</li>
            <li>Application preparation, SOP and document guidance.</li>
            <li>Support for interviews</li>
            <li>Post-admission support and career planning for global medical practice.</li>
          </ul>
        </section>
      </div>

      <Footer />
    </div>
  );
}

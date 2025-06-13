'use client';

import { motion } from 'framer-motion';

export default function Notes() {
  return (
    <section className="py-20 px-6 bg-white dark:bg-[#0f172a] text-gray-800 dark:text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto bg-gradient-to-br from-white/90 via-white/80 to-white/60 dark:from-white/5 dark:via-white/10 dark:to-white/5 rounded-3xl p-10 border border-gray-200 dark:border-white/10 shadow-xl backdrop-blur-md"
      >
        <h2 className="text-3xl font-bold text-orange-500 text-center mb-8">Additional Notes</h2>

        <ul className="space-y-4 text-sm sm:text-base">
          <li>
            <span className="font-semibold text-gray-900 dark:text-white">Flexibility:</span>{' '}
            The course schedule is designed to allow students ample time to practice and refine their skills throughout the week.
          </li>
          <li>
            <span className="font-semibold text-gray-900 dark:text-white">Review Sessions:</span>{' '}
            Ongoing review sessions are an integral part of the course, providing students with continuous support and feedback.
          </li>
          <li>
            <span className="font-semibold text-gray-900 dark:text-white">Mentorship:</span>{' '}
            The instructor will provide mentorship throughout the course, focusing on students’ individual goals and progress.
          </li>
        </ul>

        <p className="mt-6 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300">
          This curriculum ensures a comprehensive and flexible learning experience for students aspiring to excel in fashion design.
          It equips them with the skills needed to create professional-quality fashion illustrations and meet the basic qualification
          criteria for fashion design colleges.
        </p>

        <p className="mt-4 font-bold text-orange-500 text-sm sm:text-base">TOTAL HOURS – 12+</p>
      </motion.div>
    </section>
  );
}

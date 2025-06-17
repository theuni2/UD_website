'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    label: '01 Step',
    title: 'Connect',
    description: 'Schedule a FREE Discovery Call to meet our advisors and select your counselor.',
  },
  {
    label: '02 Step',
    title: 'Preparation',
    description: 'Your counselor develops a tailored action plan and a detailed Profile Building Catalog.',
  },
  {
    label: '03 Step',
    title: 'Schedule Meeting',
    description: 'Coordinate a convenient Zoom meeting time, considering global flexibility.',
  },
  {
    label: '04 Step',
    title: 'Meet the Founder',
    description: 'In a 20-minute session, align your profile with goals, whether for admissions or academic advising.',
  },
  {
    label: '05 Step',
    title: 'Review and Consider',
    description: 'Post-consultation, access materials, and compile questions for your enrollment advisor.',
  },
  {
    label: '06 Step',
    title: 'Find Your Ideal Program',
    description: 'Conclude with a recommendation review call to determine the perfect Uni Discovery program for you.',
  },
];

export default function StepFlow() {
  return (
    <section className="py-20 px-6 md:px-12 bg-gradient-to-tr from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white bg-white">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Your Personalized Journey</h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Follow these simple yet impactful steps to discover the ideal academic program tailored to you.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group relative"
          >
            <div className="absolute -top-6 left-6 bg-orange-500 text-white font-bold px-4 py-2 rounded-full shadow-md text-sm">
              {step.label}
            </div>
            <h3 className="text-xl font-semibold mb-2 mt-8 group-hover:text-orange-400 transition">{step.title}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

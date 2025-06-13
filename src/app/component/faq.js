'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'How is Uni Discovery different?',
    answer:   [
      'UD is definitely a “premium” service at less than half the price point.',
      'We believe quality > quantity yet accessibility to all',
      'Our services are personalized to each candidate through mentors and people who’ve been there, done that.',
      'We have a no-commissions system. We only recommend universities/ careers that suit candidates vs. pushing our agenda.',
      'Our team comprises of Ivy league + top university graduates with study + work experience abroad across USA, UK, JAPAN, EUROPE!'
    ],

},
  {
    question: 'Is there a guarantee to get into a university with Uni Discovery?',
    answer: [
      'There is no guarantee of anything in life BUT we know how scary the study abroad process is and we want to be there to support you every step of the way.',
      'We are confident that with our stellar team of counsellors & tutors, we will help you carve a stand-out application towards your dream university!',
    ],
  },
  {
    question: 'Do you only guide for universities or work as well?',
    answer: `We guide across every aspect associated with your “career,” that starts with the university usually. This includes entrepreneurship, launching your own media business, building your social profiles, networking, cracking interviews, getting mentored & upskilling for colleges and so much more!

`,
  },
  {
    question: 'What if I don’t like the mentorship you provide?',
    answer: [
        'We have collectively helped 1000s of students through 1v1 and group coaching sessions.',
        'We have a network of alumni that belongs to the top institutes.',
        'We have never faced a problem in our coaching feedback, however, we are happy to amicably workout a solution.'
    ],
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-white dark:bg-[#0f172a] py-20 px-4 sm:px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-10">General Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl shadow-md overflow-hidden transition-all"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-5 text-left text-gray-800 dark:text-white font-medium focus:outline-none"
              >
                <span className="flex items-start gap-2">
                  <span className="text-orange-500">
                    <svg width="20" height="20" fill="currentColor" className="mt-1">
                      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
                      <text x="50%" y="55%" textAnchor="middle" fontSize="12" fill="currentColor" dy=".3em">Q</text>
                    </svg>
                  </span>
                  {faq.question}
                </span>
                {activeIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden px-6 pb-6 text-sm text-gray-600 dark:text-gray-300"
                  >
                    {Array.isArray(faq.answer) ? (
                      <ol className="list-decimal list-inside pl-4 space-y-2">
                        {faq.answer.map((line, i) => (
                          <li key={i} className="pl-2">{line}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="pt-2">{faq.answer}</p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

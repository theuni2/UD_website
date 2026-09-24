'use client';

import { PT_Serif } from 'next/font/google';
import Image from 'next/image';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

const ptSerif = PT_Serif({ subsets: ['latin'], weight: ['400', '700'] });

export default function EssayWritingGuidance() {
  return (
    <div className={`${ptSerif.className} bg-white text-gray-800`}>
      <Nav />

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center bg-gradient-to-r from-blue-700 to-indigo-700 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/essaywriting.jpg"
            alt="Essay Writing Guidance"
            fill
            className="object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Seek Help from Online Essay Writing Guidance for University Admission Globally
          </h1>
          <p className="mt-4 text-lg">
            Master the art of crafting impactful admission essays with expert guidance from Uni Discovery.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="space-y-6 text-lg leading-relaxed text-gray-700">
          <p>
            Have you ever thought about how to write an essay for University admission globally? 
            There is no dearth of good tips and suggestions that one can follow to improve essay writing skills. 
            In today’s competitive world, presenting your best self through an essay is crucial for admissions and scholarships.
          </p>
          <p>
            Essay writing is one of the most important steps in building a profile. It allows you to present 
            your personality, ambitions, and intellectual curiosity to admission panels. With Uni Discovery’s 
            essay writing guidance, you can enhance your writing skills and prepare effective essays for global university admissions.
          </p>
        </div>
      </section>

      {/* Guidance Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <Image
              src="/images/five.png"
              alt="Essay Guidance"
              width={600}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Essay Writing Guidance Matters
            </h2>
            <ul className="list-disc list-inside space-y-3 text-gray-700">
              <li>Learn how to structure impactful admission essays.</li>
              <li>Gain tips and strategies from expert writers and professors.</li>
              <li>Understand what universities look for in global applications.</li>
              <li>Enhance writing skills through practice and professional feedback.</li>
              <li>Develop your unique narrative to stand out in applications.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">
            What You’ll Gain from Our Essay Writing Guidance
          </h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto mt-4 mb-8"></div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            'Personalized essay review and feedback sessions.',
            'Insights into global writing standards and admission formats.',
            'Guidance from experienced academic consultants.',
            'Improved structure, tone, and storytelling in essays.',
            'Confidence to present your academic journey authentically.',
            'In-depth understanding of writing for MA, PhD, and post-graduate applications.'
          ].map((point, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <p className="text-gray-700 text-lg text-center">{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expert Advice Section */}
      {/* <section className="bg-indigo-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Learn from Global Experts
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Our essay writing guidance brings together insights from accomplished authors, professors, 
              and education professionals who understand what top universities expect. 
              You’ll learn to refine your essays, highlight strengths, and meet global admission standards.
            </p>
            <p className="text-lg text-gray-700">
              Writing is an art that requires structure, reflection, and practice. With the right guidance, 
              you can develop this skill to confidently craft essays for any academic level.
            </p>
          </div>
          <div>
            <Image
              src="/images/essay-expert.jpg"
              alt="Essay Expert Guidance"
              width={600}
              height={400}
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section> */}

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-200 via-white to-blue-100 text-gray-900 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to Perfect Your Admission Essay?
        </h2>
        <p className="text-lg mb-8">
          Join Uni Discovery’s Essay Writing Guidance Program and unlock your potential to impress admission panels worldwide.
        </p>
        <a
          href="/contact"
      className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
        >
          Get Started Today
        </a>
      </section>

      <Footer />
    </div>
  );
}

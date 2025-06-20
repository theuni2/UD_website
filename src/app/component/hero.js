import React from 'react'
import './patnership.css';

const glowPulseStyle = {
  animation: 'glowPulse 2.5s ease-in-out infinite',
  '@keyframes glowPulse': {
    '0%, 100%': { boxShadow: '0 0 8px 0 rgba(106, 13, 173, 0.6)' },
    '50%': { boxShadow: '0 0 20px 6px rgba(106, 13, 173, 0.9)' },
  },
};


export default function Hero() {
  return (
<div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-blue-100">
  <section className="text-gray-600 body-font">
    <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
      
      {/* Glossy Tag */}
      <div className="mx-auto rounded-4xl bg-white/10 px-4 py-1 font-extrabold backdrop-blur-md shadow-md border border-orange-500 mb-2">
        Uni Discovery
      </div>

      <div className="text-center lg:w-2/3 w-full">
        <h1 className="title-font sm:text-7xl text-3xl mb-4 text-gray-900 font-bold">
          Turning Dreams into <span className="animated-gradient-text">Acceptance Letters</span>
        </h1>

        <p className="mb-8 leading-relaxed">
          Premium mentorship for global college admissions. <br />
          We prep students for the <span className="font-bold">3Cs: Colleges, Courses & Careers.</span><br />
          From profile building to application success — we guide you to the <span className="font-bold">world's top 30 universities.</span>
        </p>

        {/* Responsive Button Group */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
          <a  href='/contact'>
          <button
            style={{
              animation: 'glowPulse 2s infinite',
              boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
            }}
            className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110 w-full sm:w-auto"
        
         >
            Book a 1:1 Session
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
</a>
<a href='#services'>
          <button className="inline-flex items-center justify-center text-gray-700 bg-gray-100 border-2 border-blue-600 rounded-xl py-2 px-6 text-lg hover:bg-gray-200 w-full sm:w-auto">
            Know More
          </button>
</a>
        </div>
      </div>
    </div>
  </section>
</div>


  )
}

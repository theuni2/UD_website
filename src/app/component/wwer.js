import React from 'react'

export default function Wwer() {
  return (
    <div>
<section className="bg-white py-16 px-6 md:px-24 lg:px-32 text-gray-800">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    {/* Left side: Image with circular background */}
    <div className="relative w-full flex justify-center items-center">
      {/* Decorative circle behind */}
      {/* <div className="absolute w-72 h-72 bg-[#1329d3] rounded-full -top-8 -left-8 z-0 opacity-20 md:w-96 md:h-96 md:-top-12 md:-left-12"></div> */}

      {/* Student image */}
      <img
        src="images/whower.png"
        alt="Students exploring"
        className="relative z-10 rounded-xl w-[75%]  max-w-md object-cover"
      />
    </div>

    {/* Right side: Text content */}
    <div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Who Are We?</h2>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed">
        We are a premium mentorship community helping ambitious students unlock their full potential and gain admission to top colleges across the globe.
        With access to leading mentors, psychometric tools, and tailored guidance, we make your journey to world-class universities seamless.
      </p>

      <ul className="space-y-3 text-gray-700 text-base">
        <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Personalized roadmap for &nbsp; <b> Colleges, Courses & Careers (3Cs)</b></li>
        <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Fast-track guidance for overseas admissions</li>
        <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Community and network that grows with you</li>
      </ul>

      <p className="mt-6 font-semibold text-gray-900">
        🎓 Official partners of <span className="text-[#3B4CCA] font-bold">Harvard Student Agencies,</span> with a network of students across five countries — the UK, Singapore, USA, Dubai, and India.
      </p>
    </div>

  </div>
</section>


    </div>
  )
}

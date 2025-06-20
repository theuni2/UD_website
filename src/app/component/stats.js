import React from 'react'

export default function Stats() {
  return (
<div>
  <section className="text-gray-600 body-font bg-white">
    <div className="container px-5 py-24 mx-auto">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Global Impact</h1>
        <div className="w-24 h-1 mx-auto bg-indigo-500 rounded"></div>
        <p className="mt-4 text-gray-600 text-base">
          Empowering students and educators across the globe through collaboration and innovation.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center text-center border border-gray-200 rounded-lg shadow-lg">
        {/* Community Members */}
        <div className="p-6 sm:w-1/3 w-full border-b sm:border-b-0 sm:border-r border-gray-300">
          <img src="/images/membericon.png" alt="member icon" className="h-16 w-16 mx-auto mb-4" />
          <h2 className="title-font font-medium text-4xl text-gray-900">6000+</h2>
          <p className="leading-relaxed font-bold">Community Members Internationally</p>
        </div>

        {/* Professors */}
        <div className="p-6 sm:w-1/3 w-full border-b sm:border-b-0 sm:border-r border-gray-300">
          <img src="/images/professoricon.png" alt="professor icon" className="h-16 w-16 mx-auto mb-4" />
          <h2 className="title-font font-medium text-4xl text-gray-900">20+</h2>
          <p className="leading-relaxed font-bold">Professors/ Thought Leaders from Ivy League Institutions</p>
        </div>

        {/* Workshops */}
        <div className="p-6 sm:w-1/3 w-full">
          <img src="/images/workshop.png" alt="workshop icon" className="h-16 w-16 mx-auto mb-4" />
          <h2 className="title-font font-medium text-4xl text-gray-900">100s</h2>
          <p className="leading-relaxed font-bold">Of Workshops Online/Offline on Different Career Themes & Models</p>
        </div>
      </div>
    </div>
  </section>
</div>


  )
}

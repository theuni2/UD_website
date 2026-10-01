// import React from 'react'

// export default function Stats() {
//   return (
// <div>
//   <section className="text-gray-600 body-font bg-white">
//     <div className="container px-5 py-24 mx-auto">
//       {/* Heading */}
//       <div className="text-center mb-12">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">Our Global Impact</h1>
//         <div className="w-24 h-1 mx-auto bg-indigo-500 rounded"></div>
//         <p className="mt-4 text-gray-600 text-base">
//           Empowering students and educators across the globe through collaboration and innovation.
//         </p>
//       </div>

//       <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center text-center border border-gray-200 rounded-lg shadow-lg">
//         {/* Community Members */}
//         <div className="p-6 sm:w-1/3 w-full border-b sm:border-b-0 sm:border-r border-gray-300">
//           <img src="/images/membericon.png" alt="member icon" className="h-16 w-16 mx-auto mb-4" />
//           <h2 className="title-font font-medium text-4xl text-gray-900">6000+</h2>
//           <p className="leading-relaxed font-bold">Community Members Internationally</p>
//         </div>

//         {/* Professors */}
//         <div className="p-6 sm:w-1/3 w-full border-b sm:border-b-0 sm:border-r border-gray-300">
//           <img src="/images/professoricon.png" alt="professor icon" className="h-16 w-16 mx-auto mb-4" />
//           <h2 className="title-font font-medium text-4xl text-gray-900">20+</h2>
//           <p className="leading-relaxed font-bold">Professors/ Thought Leaders from Ivy League Institutions</p>
//         </div>

//         {/* Workshops */}
//         <div className="p-6 sm:w-1/3 w-full">
//           <img src="/images/workshop.png" alt="workshop icon" className="h-16 w-16 mx-auto mb-4" />
//           <h2 className="title-font font-medium text-4xl text-gray-900">100s</h2>
//           <p className="leading-relaxed font-bold">Of Workshops Online/Offline on Different Career Themes & Models</p>
//         </div>
//       </div>
//     </div>
//   </section>
// </div>


//   )
// }


import React from 'react'

export default function Stats() {
  return (
    <div className="relative">
      {/* Background Decorative Element */}
      <div className="absolute inset-0 bg-[#f8fafc] skew-y-1 transform origin-top-left -z-10"></div>

      <section className="text-gray-600 body-font py-24">
        <div className="container px-5 mx-auto">
          
          {/* Heading */}
          <div className="text-center mb-20">
            <span className="text-[#3B4CCA] font-bold tracking-widest text-xs uppercase px-3 py-1 bg-blue-50 rounded-full">
              Real-World Metrics
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-4">
              Our Global <span className="text-[#6A0DAD]">Impact</span>
            </h2>
            <div className="w-24 h-1.5 mx-auto bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] rounded-full"></div>
            <p className="mt-6 text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              Empowering the next generation of leaders through a high-octane community and elite academic partnerships.
            </p>
          </div>

          {/* Stats Container */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            
            {/* Community Members */}
            <div className="p-10 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors border-b md:border-b-0 md:border-r border-gray-100">
              <div className="bg-blue-100 p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-[#3B4CCA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="title-font font-black text-5xl text-gray-900 mb-2">25k+</div>
              <p className="text-[#6A0DAD] font-bold text-sm uppercase tracking-wider mb-2">Professional Network</p>
              <p className="leading-relaxed text-gray-500 text-sm">
                Active community members and student followers across LinkedIn and WhatsApp.
              </p>
            </div>

            {/* Professors/Ivy League */}
            <div className="p-10 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors border-b md:border-b-0 md:border-r border-gray-100">
              <div className="bg-purple-100 p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-[#6A0DAD]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div className="title-font font-black text-5xl text-gray-900 mb-2">20+</div>
              <p className="text-[#6A0DAD] font-bold text-sm uppercase tracking-wider mb-2">Ivy League Mentors</p>
              <p className="leading-relaxed text-gray-500 text-sm">
                Thought leaders and counsellors from the world's most prestigious institutions.
              </p>
            </div>

            {/* Workshops */}
            <div className="p-10 flex flex-col items-center text-center group hover:bg-slate-50 transition-colors">
              <div className="bg-orange-100 p-4 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="title-font font-black text-5xl text-gray-900 mb-2">100+</div>
              <p className="text-[#6A0DAD] font-bold text-sm uppercase tracking-wider mb-2">Global Workshops</p>
              <p className="leading-relaxed text-gray-500 text-sm">
                Interactive sessions delivered across 5 countries on career modeling and branding.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
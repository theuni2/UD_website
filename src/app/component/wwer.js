// import React from 'react'

// export default function Wwer() {
//   return (
//     <div>
// <section className="bg-white py-16 px-6 md:px-24 lg:px-32 text-gray-800">
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

//     {/* Left side: Image with circular background */}
//     <div className="relative w-full flex justify-center items-center">
//       {/* Decorative circle behind */}
//       {/* <div className="absolute w-72 h-72 bg-[#1329d3] rounded-full -top-8 -left-8 z-0 opacity-20 md:w-96 md:h-96 md:-top-12 md:-left-12"></div> */}

//       {/* Student image */}
//       <img
//         src="images/whower.png"
//         alt="Students exploring"
//         className="relative z-10 rounded-xl w-[75%]  max-w-md object-cover"
//       />
//     </div>

//     {/* Right side: Text content */}
//     <div>
//       <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Who Are We?</h2>
//       <p className="text-lg text-gray-700 mb-6 leading-relaxed">
//         We are a premium mentorship community helping ambitious students unlock their full potential and gain admission to top colleges across the globe.
//         With access to leading mentors, psychometric tools, and tailored guidance, we make your journey to world-class universities seamless.
//       </p>

//       <ul className="space-y-3 text-gray-700 text-base">
//         <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Personalized roadmap for &nbsp; <b> Colleges, Courses & Careers (3Cs)</b></li>
//         <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Fast-track guidance for overseas admissions</li>
//         <li className="flex items-start"><span className="text-[#6A0DAD] mr-2">✔</span> Community and network that grows with you</li>
//       </ul>

//       <p className="mt-6 font-semibold text-gray-900">
//         🎓 Official partners of <span className="text-[#3B4CCA] font-bold">Harvard Student Agencies,</span> with a network of students across five countries — the UK, Singapore, USA, Dubai, and India.
//       </p>
//     </div>

//   </div>
// </section>


//     </div>
//   )
// }


import React from 'react'

export default function Wwer() {
  return (
    <div>
      <section className="bg-white py-20 px-6 md:px-24 lg:px-32 text-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left side: Image with Decorative Elements */}
          <div className="relative group">
            {/* Background Accent - Soft Purple Glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl blur-2xl opacity-50 group-hover:opacity-80 transition duration-500"></div>
            
            <div className="relative z-10 flex justify-center">
              <img
                src="images/whower.png"
                alt="Students exploring"
                className="rounded-2xl shadow-2xl w-full max-w-md object-cover transform transition duration-500 hover:scale-[1.02]"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-2 bg-white p-4 shadow-xl rounded-xl border border-gray-100 hidden sm:block animate-bounce-slow">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Success Rate</p>
                <p className="text-2xl font-black text-[#6A0DAD]">98%</p>
              </div>
            </div>
          </div>

          {/* Right side: Text content */}
          <div>
            <div className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
              Global Education Leaders
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              Bridge the Gap to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">World-Class Success</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We aren't just consultants; we are a <strong>premium mentorship ecosystem</strong>. We empower ambitious students to navigate the complex landscape of Ivy League and Oxbridge admissions with surgical precision.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { title: "The 3Cs Framework", desc: "Strategic roadmap for Colleges, Courses & Careers." },
                { title: "Elite Network", desc: "Fast-track access to top-tier overseas admissions." },
                { title: "Global Community", desc: "A network spanning 5 countries and 50+ top universities." }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-purple-100 p-1 rounded-full">
                    <svg className="w-4 h-4 text-[#6A0DAD]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900">{item.title}:</span>
                    <span className="text-gray-600"> {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-l-4 border-[#3B4CCA]">
              <p className="text-sm md:text-base font-medium text-gray-800 italic">
                "Official partners of <span className="text-[#3B4CCA] font-bold">Harvard Student Agencies</span>. Our footprint extends across the UK, Singapore, USA, Dubai, and India."
              </p>
            </div>
          </div>
        </div>

        {/* University Logo Section */}
        <div className="mt-24 border-t border-gray-100 pt-12">
          <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-10">
            Guiding Students to the World's Most Prestigious Institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Replace these URLs with local paths if you have them */}
            <img className="h-10 md:h-12 object-contain" src="/images/collegelogo/harvard.png" alt="Harvard" />
            <img className="h-8 md:h-10 object-contain" src="/images/collegelogo/oxford.png" alt="Oxford" />
            <img className="h-9 md:h-11 object-contain" src="/images/collegelogo/cambridge.png" alt="Cambridge" />
            <img className="h-8 md:h-10 object-contain" src="/images/collegelogo/yale.png" alt="Yale" />
            <img className="h-10 md:h-12 object-contain" src="/images/collegelogo/stanford.png" alt="Stanford" />
          </div>
        </div>
      </section>
    </div>
  )
}
"use client"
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
        <div className="mt-20">
              <p className="text-sm font-bold text-black uppercase tracking-[0.25em] mb-8">
                Our Students Headed To
              </p>

              <div className="flex flex-wrap justify-center items-center gap-10 opacity-80 grayscale-0 transition-all duration-500">

                <img
                  src="/images/collegelogo/harvard.png"
                  alt="Harvard"
                  className="h-14 object-contain hover:scale-110 transition-transform duration-300"
                />

                <img
                  src="/images/collegelogo/oxford.png"
                  alt="Oxford"
                  className="h-14 object-contain hover:scale-110 transition-transform duration-300"
                />

                <img
                  src="/images/collegelogo/princeton1.png"
                  alt="Princeton"
                  className="h-14 object-contain hover:scale-110 transition-transform duration-300"
                />

                <img
                  src="/images/collegelogo/stanford.png"
                  alt="Stanford"
                  className="h-14 object-contain hover:scale-110 transition-transform duration-300"
                />

                <img
                  src="/images/collegelogo/cambridge.png"
                  alt="Cambridge"
                  className="h-14 object-contain hover:scale-110 transition-transform duration-300"
                />
              </div>
       </div>
      </div>
    </div>
  </section>
</div>


  )
}
// import React from 'react'
// import './patnership.css';

// export default function Hero() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
//       {/* Background GIF/Video Overlay */}
//       <div className="absolute inset-0 z-0">
//         <img 
//           src="https://i.giphy.com/BiOSVU5K9rXR6.webp"
//           alt="background"
//           className="w-full h-full object-cover opacity-20"
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white/80 to-purple-50"></div>
//       </div>

//       <section className="relative z-10 text-gray-600 body-font w-full">
//         <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
          
//           {/* Glossy Tag */}
//           <div className="mx-auto rounded-full bg-white/30 px-6 py-1 font-extrabold backdrop-blur-md shadow-sm border border-orange-400 mb-6 text-orange-600 tracking-wide">
//             UNI DISCOVERY
//           </div>

//           <div className="text-center lg:w-2/3 w-full">
//             <h1 className="title-font sm:text-7xl text-4xl mb-6 text-gray-900 font-extrabold tracking-tight">
//               Turning Dreams into <br />
//               <span className="animated-gradient-text">Acceptance Letters</span>
//             </h1>

//             <p className="mb-10 leading-relaxed text-lg text-gray-700 max-w-2xl mx-auto">
//               Premium mentorship for global college admissions. <br />
//               We prep students for the <span className="font-bold text-blue-700">3Cs: Colleges, Courses & Careers.</span><br />
//               From profile building to success — we guide you to the <span className="font-bold text-purple-700">world's top 30 universities.</span>
//             </p>

//             {/* Button Group */}
//             <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
//               <a href='/contact' className="w-full sm:w-auto">
//                 <button className="glow-button inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3 px-8 rounded-xl text-lg font-semibold shadow-lg transform transition-all hover:scale-105 w-full">
//                   Book a 1:1 Session
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                   </svg>
//                 </button>
//               </a>
//               <a href='#services' className="w-full sm:w-auto">
//                 <button className="inline-flex items-center justify-center text-gray-700 bg-white/50 backdrop-blur-sm border-2 border-blue-600 rounded-xl py-3 px-8 text-lg font-semibold hover:bg-blue-50 transition-colors w-full">
//                   Know More
//                 </button>
//               </a>
//             </div>

//             {/* Trust Badges / University Logos */}
//             <div className="mt-16">
//               <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Our Students Headed To</p>
//               <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
//                 <img src="/images/collegelogo/harvard.png" alt="Harvard" className="h-14" />
//                 {/* <img src="/images/collegelogo/yale.png" alt="Yale" className="h-10" /> */}
//                 <img src="/images/collegelogo/oxford.png" alt="Oxford" className="h-14" />
//                 <img src="/images/collegelogo/princeton.png" alt="Princeton" className="h-14" />
//                 <img src="/images/collegelogo/stanford.png" alt="Stanford" className="h-14" />
//                 <img src="/images/collegelogo/cambridge.png" alt="Cambridge" className="h-14" />
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }




// import React from 'react'
// import './patnership.css';

// export default function Hero() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
//       {/* Background GIF/Video Overlay */}
//       <div className="absolute inset-0 z-0">
//         <img 
//           // Note: Use a direct image link. 
//           src="https://media.giphy.com/media/BiOSVU5K9rXR6/giphy.gif" 
//           alt="background"
//           className="w-full h-full object-cover"
//         />
//         {/* Adjusted opacity from 80 to 40 so the image is visible */}
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white/60 to-purple-50/60"></div>
//       </div>

//       <section className="relative z-10 text-gray-600 body-font w-full">
//         <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
          
//           {/* Glossy Tag */}
//           <div className="mx-auto rounded-full bg-white/50 px-6 py-1 font-extrabold backdrop-blur-md shadow-sm border border-orange-400 mb-6 text-orange-600 tracking-wide">
//             UNI DISCOVERY
//           </div>

//           <div className="text-center lg:w-2/3 w-full">
//             <h1 className="title-font sm:text-7xl text-4xl mb-6 text-gray-900 font-extrabold tracking-tight">
//               Turning Dreams into <br />
//               <span className="animated-gradient-text">Acceptance Letters</span>
//             </h1>

//             <p className="mb-10 leading-relaxed text-lg text-black font-extrabold max-w-2xl mx-auto">
//               Premium mentorship for global college admissions. <br />
//               We prep students for the <span className="font-bold text-blue-700">3Cs: Colleges, Courses & Careers.</span><br />
//               From profile building to success — we guide you to the <span className="font-bold text-purple-700">world's top 30 universities.</span>
//             </p>

//             {/* Button Group */}
//             <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
//               <a href='/contact' className="w-full sm:w-auto">
//                 <button className="glow-button inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3 px-8 rounded-xl text-lg font-semibold shadow-lg transform transition-all hover:scale-105 w-full">
//                   Book a 1:1 Session
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                   </svg>
//                 </button>
//               </a>
//               <a href='#services' className="w-full sm:w-auto">
//                 <button className="inline-flex items-center justify-center text-gray-700 bg-white/50 backdrop-blur-sm border-2 border-blue-600 rounded-xl py-3 px-8 text-lg font-semibold hover:bg-blue-50 transition-colors w-full">
//                   Know More
//                 </button>
//               </a>
//             </div>

//             {/* Trust Badges */}
//             <div className="mt-16">
//               <p className="text-sm font-bold text-black uppercase tracking-widest mb-6">Our Students Headed To</p>
//               <div className="flex flex-wrap justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
//                 <img src="/images/collegelogo/harvard.png" alt="Harvard" className="h-14" />
//                 <img src="/images/collegelogo/oxford.png" alt="Oxford" className="h-14" />
//                 <img src="/images/collegelogo/princeton.png" alt="Princeton" className="h-14" />
//                 <img src="/images/collegelogo/stanford.png" alt="Stanford" className="h-14" />
//                 <img src="/images/collegelogo/cambridge.png" alt="Cambridge" className="h-14" />
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   )
// }


// "use client";

// import React from "react";
// import "./patnership.css";

// export default function Hero() {
//   return (
//     <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      
//       {/* Background GIF */}
//       <div className="absolute inset-0 z-0">
//         <img
//           src="https://media.giphy.com/media/BiOSVU5K9rXR6/giphy.gif"
//           alt="background"
//           className="w-full h-full object-cover scale-110"
//         />

//         {/* Premium Dark Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-br from-[#050816]/80 via-[#0B1120]/70 to-[#140B2D]/80"></div>

//         {/* Premium Glow Effects */}
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,76,202,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(106,13,173,0.22),transparent_30%)]"></div>

//         {/* Soft Blur Layer */}
//         <div className="absolute inset-0 backdrop-blur-[2px]"></div>
//       </div>

//       {/* Hero Section */}
//       <section className="relative z-10 text-white body-font w-full">
//         <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">

//           {/* Premium Glass Badge */}
//           <div className="mx-auto rounded-full bg-white/10 px-6 py-2 font-extrabold backdrop-blur-xl shadow-2xl border border-white/20 mb-8 text-orange-300 tracking-[0.2em] uppercase">
//             UNI DISCOVERY
//           </div>

//           <div className="text-center lg:w-2/3 w-full">

//             {/* Main Heading */}
//             <h1 className="title-font sm:text-7xl text-4xl mb-6 text-white font-black tracking-tight leading-tight drop-shadow-2xl">
//               Turning Dreams Into <br />
//               <span className="animated-gradient-text">
//                 Acceptance Letters
//               </span>
//             </h1>

//             {/* Subtitle */}
//             <p className="mb-10 leading-relaxed text-lg text-gray-200 font-medium max-w-3xl mx-auto">
//               Premium mentorship for global college admissions.
//               <br />
//               We prep students for the{" "}
//               <span className="font-bold text-blue-400">
//                 3Cs: Colleges, Courses & Careers.
//               </span>
//               <br />
//               From profile building to success — we guide you to the{" "}
//               <span className="font-bold text-purple-400">
//                 world’s top 30 universities.
//               </span>
//             </p>

//             {/* Buttons */}
//             <div className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-6">

//               {/* Primary CTA */}
//               <a href="/contact" className="w-full sm:w-auto">
//                 <button className="group glow-button inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border border-white/10 py-4 px-10 rounded-2xl text-lg font-semibold shadow-[0_10px_40px_rgba(59,76,202,0.35)] transform transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_50px_rgba(106,13,173,0.45)] w-full">
//                   Book a 1:1 Session

//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M17 8l4 4m0 0l-4 4m4-4H3"
//                     />
//                   </svg>
//                 </button>
//               </a>

//               {/* Secondary CTA */}
//               <a href="#services" className="w-full sm:w-auto">
//                 <button className="inline-flex items-center justify-center text-white bg-white/5 backdrop-blur-xl border border-white/20 rounded-2xl py-4 px-10 text-lg font-semibold hover:bg-white/10 transition-all duration-300 w-full">
//                   Know More
//                 </button>
//               </a>
//             </div>

            {/* University Logos */}
//             <div className="mt-20">
//               <p className="text-sm font-bold text-gray-300 uppercase tracking-[0.25em] mb-8">
//                 Our Students Headed To
//               </p>

//               <div className="flex flex-wrap justify-center items-center gap-10 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">

//                 <img
//                   src="/images/collegelogo/harvard.png"
//                   alt="Harvard"
//                   className="h-14 object-contain hover:scale-110 transition-transform duration-300"
//                 />

//                 <img
//                   src="/images/collegelogo/oxford.png"
//                   alt="Oxford"
//                   className="h-14 object-contain hover:scale-110 transition-transform duration-300"
//                 />

//                 <img
//                   src="/images/collegelogo/princeton.png"
//                   alt="Princeton"
//                   className="h-14 object-contain hover:scale-110 transition-transform duration-300"
//                 />

//                 <img
//                   src="/images/collegelogo/stanford.png"
//                   alt="Stanford"
//                   className="h-14 object-contain hover:scale-110 transition-transform duration-300"
//                 />

//                 <img
//                   src="/images/collegelogo/cambridge.png"
//                   alt="Cambridge"
//                   className="h-14 object-contain hover:scale-110 transition-transform duration-300"
//                 />
//               </div>
// //             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
// 'use client';

// import React, { useState } from 'react';

// // Static regional highlights database matching the 3Cs framework
// const REGION_HIGHLIGHTS = {
//   USA: {
//     badge: "STEM OPT Advantage",
//     title: "Up to 36-Month Stay-back Visa",
//     detail: "Maximize your post-study career trajectory. Gain access to tech and finance epicenters with curated GRE waivers."
//   },
//   UK: {
//     badge: "Accelerated Tracks",
//     title: "1-Year Programs & Graduate Route",
//     detail: "Save on tuition and living costs. Qualify for the 2-Year Post-Study Work Visa with IELTS waivers based on medium of instruction."
//   },
//   Singapore: {
//     badge: "Asian Financial Hub",
//     title: "NUS, NTU & SMU Integration",
//     detail: "Target APAC corporate headquarters. Fast-track your career with high-ROI Master's programs connected to global tech firms."
//   },
//   Europe: {
//     badge: "Minimal Tuition",
//     title: "Public University Frameworks",
//     detail: "Access world-class research institutes in Germany, France, or Netherlands with low-tuition or fully-funded English-taught options."
//   }
// };

// export default function MastersHero() {
//   const [activeRegion, setActiveRegion] = useState('USA');

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-blue-100 relative overflow-hidden">
      
//       {/* Dynamic Keyframes and Styling Injections */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         @keyframes glowPulse {
//           0%, 100% { box-shadow: 0 0 8px 0 rgba(106, 13, 173, 0.6); }
//           50% { box-shadow: 0 0 20px 6px rgba(106, 13, 173, 0.9); }
//         }
        
//         .animated-gradient-text {
//           background: linear-gradient(to right, #3B4CCA, #6A0DAD, #ff7b00, #3B4CCA);
//           background-size: 300% auto;
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           animation: textShine 6s linear infinite;
//         }

//         @keyframes textShine {
//           0% { background-position: 0% 50%; }
//           100% { background-position: 300% 50%; }
//         }
//       `}} />

//       <section className="text-gray-600 body-font pt-24 pb-20">
//         <div className="container mx-auto flex px-5 py-12 items-center justify-center flex-col">
          
//           {/* Glossy tag matching the original style guide */}
//           <div className="mx-auto rounded-full bg-white/40 px-5 py-1.5 font-extrabold backdrop-blur-md shadow-md border border-orange-500 mb-6 text-sm text-gray-800 tracking-wide">
//             🎓 Master/ MBA admissions 2026-2027
//           </div>

//           <div className="text-center lg:w-3/4 w-full">
//             <h1 className="title-font sm:text-7xl text-3xl mb-6 text-gray-900 font-bold leading-tight">
//               Your Master's Journey to <span className="animated-gradient-text">Acceptance Letters</span>
//             </h1>

//             <p className="mb-8 text-base sm:text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto">
//               Premium mentorship built for global PG applicants. We align your profile around the <span className="font-bold text-gray-900">3Cs: Colleges, Courses & Careers</span> to target top tier Master/ MBA programs across the globe. No generic templates just high impact placement engineering.
//             </p>

//             {/* Interactive Region Selector */}
//             <div className="mb-10 max-w-2xl mx-auto">
//               <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
//                 Explore Your Destination Advantages
//               </p>
//               <div className="flex flex-wrap justify-center gap-2.5">
//                 {Object.keys(REGION_HIGHLIGHTS).map((region) => (
//                   <button
//                     key={region}
//                     onClick={() => setActiveRegion(region)}
//                     className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
//                       activeRegion === region
//                         ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white border-transparent shadow-md'
//                         : 'bg-white/60 text-gray-600 hover:bg-white border-blue-200 hover:border-blue-400'
//                     }`}
//                   >
//                     {region}
//                   </button>
//                 ))}
//               </div>

//               {/* Real-time Dynamic Feedback Panel */}
//               {/* <div className="mt-6 bg-white/60 backdrop-blur-sm border border-blue-200/50 rounded-2xl p-5 shadow-sm text-left max-w-xl mx-auto transition-all duration-500 transform hover:scale-[1.01]">
//                 <div className="flex items-center gap-2 mb-1.5">
//                   <span className="text-xs font-bold bg-orange-500/10 text-orange-600 px-2 py-0.5 rounded border border-orange-500/20">
//                     {REGION_HIGHLIGHTS[activeRegion].badge}
//                   </span>
//                   <h4 className="text-sm font-bold text-gray-900">
//                     {REGION_HIGHLIGHTS[activeRegion].title}
//                   </h4>
//                 </div>
//                 <p className="text-xs text-gray-600 leading-relaxed">
//                   {REGION_HIGHLIGHTS[activeRegion].detail}
//                 </p>
//               </div>*/}
//             </div> 

//             {/* Action Button Group */}
//             <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
//               <a href="/contact">
//                 <button
//                   style={{
//                     animation: 'glowPulse 2s infinite',
//                     boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
//                   }}
//                   className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2.5 px-7 rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110 w-full sm:w-auto"
//                 >
//                   Book a Master/ MBA Strategy Session
//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="w-5 h-5 ml-2"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                   >
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                   </svg>
//                 </button>
//               </a>
//               <a href="#eligibility">
//                 <button className="inline-flex items-center justify-center text-gray-700 bg-white/50 backdrop-blur-sm border-2 border-blue-600 rounded-xl py-2.5 px-7 text-lg font-semibold hover:bg-gray-100 transition-colors w-full sm:w-auto">
//                   Evaluate My Profile
//                 </button>
//               </a>
//             </div>

//             {/* University Placements Showcase */}
//             <div className="mt-20">
//               <p className="text-sm font-bold text-black uppercase tracking-[0.25em] mb-8">
//                 Our Master/ Alumni Headed To
//               </p>

//               <div className="flex flex-wrap justify-center items-center gap-10 opacity-80 transition-all duration-500">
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
//                   src="/images/collegelogo/princeton1.png"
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
//             </div>

//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }



'use client';

import React, { useState } from 'react';

// Static regional highlights database matching the 3Cs framework
const REGION_HIGHLIGHTS = {
  USA: {
    badge: "STEM OPT Advantage",
    title: "Up to 36-Month Stay-back Visa",
    detail: "Maximize your post-study career trajectory. Gain access to tech and finance epicenters with curated GRE waivers.",
    // M7 & Ivy League Global Elite
    logos: [
      { name: "Harvard", src: "/images/collegelogo/harvard.png" },
      { name: "Stanford", src: "/images/collegelogo/stanford.png" },
      { name: "Wharton", src: "/images/collegelogo/wharton.png" },
      { name: "Columbia", src: "/images/collegelogo/columbia.png" },
      { name: "MIT Sloan", src: "/images/collegelogo/mitsloan.png" }
    ]
  },
  UK: {
    badge: "Accelerated Tracks",
    title: "1-Year Programs & Graduate Route",
    detail: "Save on tuition and living costs. Qualify for the 2-Year Post-Study Work Visa with IELTS waivers based on medium of instruction.",
    // Elite G5 & Top Business Schools
    logos: [
      { name: "Oxford", src: "/images/collegelogo/oxford.png" },
      { name: "Cambridge", src: "/images/collegelogo/cambridge.png" },
      { name: "LBS", src: "/images/collegelogo/lbs.png" },
      { name: "LSE", src: "/images/collegelogo/lse_logo.png" },
      { name: "Imperial", src: "/images/collegelogo/imperial.png" }
    ]
  },
  Singapore: {
    badge: "Asian Financial Hub",
    title: "NUS, NTU & SMU Integration",
    detail: "Target APAC corporate headquarters. Fast-track your career with high-ROI Masters programs connected to global tech firms.",
    // Elite APAC Tier-1
    logos: [
      { name: "NUS", src: "/images/collegelogo/nus.png" },
      { name: "NTU", src: "/images/collegelogo/ntu.png" },
      { name: "SMU", src: "/images/collegelogo/smu.png" },
      { name: "INSEAD Sing.", src: "/images/collegelogo/insead.png" }
    ]
  },
  Europe: {
    badge: "Minimal Tuition",
    title: "Public University Frameworks",
    detail: "Access world-class research institutes in Germany, France, or Netherlands with low-tuition or fully-funded English-taught options.",
    // Continental Tier-1 Blue Chips
    logos: [
      { name: "HEC Paris", src: "/images/collegelogo/hec.png" },
      { name: "INSEAD", src: "/images/collegelogo/insead.png" },
      { name: "IE Madrid", src: "/images/collegelogo/ie.png" },
      { name: "St. Gallen", src: "/images/collegelogo/stgallen.png" },
      // { name: "TU Munich", src: "/images/collegelogo/tum.png" }
    ]
  }
};

export default function MastersHero() {
  const [activeRegion, setActiveRegion] = useState('USA');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-blue-100 relative overflow-hidden">
      
      {/* Dynamic Keyframes and Styling Injections */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 8px 0 rgba(106, 13, 173, 0.6); }
          50% { box-shadow: 0 0 20px 6px rgba(106, 13, 173, 0.9); }
        }
        
        .animated-gradient-text {
          background: linear-gradient(to right, #3B4CCA, #6A0DAD, #ff7b00, #3B4CCA);
          background-size: 300% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 6s linear infinite;
        }

        @keyframes textShine {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
      `}} />

      <section className="text-gray-600 body-font pt-24 pb-20">
        <div className="container mx-auto flex px-5 py-12 items-center justify-center flex-col">
          
          {/* Glossy tag matching the original style guide */}
          <div className="mx-auto rounded-full bg-white/40 px-5 py-1.5 font-extrabold backdrop-blur-md shadow-md border border-orange-500 mb-6 text-sm text-gray-800 tracking-wide">
            🎓 Masters/ MBA admissions 2026-2027
          </div>

          <div className="text-center lg:w-3/4 w-full">
            <h1 className="title-font sm:text-7xl text-3xl mb-6 text-gray-900 font-bold leading-tight">
              Your Masters Journey to <span className="animated-gradient-text">Acceptance Letters</span>
            </h1>

            <p className="mb-8 text-base sm:text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto">
              Premium mentorship built for global PG applicants. We align your profile around the <span className="font-bold text-gray-900">3Cs: Colleges, Courses & Careers</span> to target top tier Master/ MBA programs across the globe. No generic templates just high impact placement engineering.
            </p>

            {/* Interactive Region Selector */}
            <div className="mb-10 max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">
                Explore Your Destination Advantages
              </p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {Object.keys(REGION_HIGHLIGHTS).map((region) => (
                  <button
                    key={region}
                    onClick={() => setActiveRegion(region)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                      activeRegion === region
                        ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white border-transparent shadow-md'
                        : 'bg-white/60 text-gray-600 hover:bg-white border-blue-200 hover:border-blue-400'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div> 

            {/* Action Button Group */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
              <a href="/contact">
                <button
                  style={{
                    animation: 'glowPulse 2s infinite',
                    boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
                  }}
                  className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2.5 px-7 rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110 w-full sm:w-auto"
                >
                  Book a Masters/ MBA Strategy Session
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
              {/* <a href="#eligibility">
                <button className="inline-flex items-center justify-center text-gray-700 bg-white/50 backdrop-blur-sm border-2 border-blue-600 rounded-xl py-2.5 px-7 text-lg font-semibold hover:bg-gray-100 transition-colors w-full sm:w-auto">
                  Evaluate My Profile
                </button>
              </a> */}
            </div>

            {/* University Placements Showcase */}
            <div className="mt-20">
              <p className="text-sm font-bold text-black uppercase tracking-[0.25em] mb-8">
                Our Masters/ Alumni Headed To
              </p>

              {/* Dynamic Logo Wrapper with smooth transitions */}
              <div className="flex flex-wrap justify-center items-center gap-10 opacity-90 min-h-[60px] transition-all duration-500 ease-in-out px-4">
                {REGION_HIGHLIGHTS[activeRegion].logos.map((logo, idx) => (
                  <div key={`${activeRegion}-${idx}`} className="flex flex-col items-center justify-center group">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      onError={(e) => {
                        // Safe fallback handling: If asset is missing, hide broken icon and let text handle it beautifully
                        e.target.style.display = 'none';
                      }}
                      className="h-14 object-contain filter grayscale hover:grayscale-0 contrast-125 hover:scale-110 transition-all duration-300"
                    />
                    {/* Tiny clean caption text below to guarantee visibility even if image assets path changes */}
                    <span className="text-[10px] text-gray-400 font-bold tracking-wider mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {logo.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
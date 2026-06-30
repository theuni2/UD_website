// 'use client';

// import React, { useState } from 'react';

// export default function FaqForm() {
//   const [openFaq, setOpenFaq] = useState(0);

//   const faqData = [
//     // {
//     //   question: "How does Uni Discovery maximize funding or secure 100% tuition waivers?",
//     //   answer: "We focus on positioning your profile for Graduate Assistantships (GA) and Teaching Assistantships (TA). By identifying specific professors whose research aligns with your projects and optimizing your technical narrative, we help you secure department-level waivers and stipends directly rather than relying solely on general merit scholarship pools."
//     // },
//     {
//       question: "Can I apply to Top 30 global universities if my undergraduate CGPA is below 8.0?",
//       answer: "Absolutely. We build what we call an 'Academic Spike'. If your CGPA is lower, we balance it by building out strong technical publications, verified open-source contributions, or specific analytical research papers. This directly proves your capability to graduate admissions committees, as shown by our real student placements."
//     },
//     {
//       question: "How do you handle GRE/GMAT waivers without diluting profile strength?",
//       answer: "When applying with a test waiver, your Statement of Purpose (SOP) and Letters of Recommendation (LOR) must carry heavier quantitative proof. We map out your undergraduate transcripts to highlight specific high-grade performances in advanced math, statistical modeling, or core technical coursework to satisfy the admissions team's data prerequisites."
//     },
//     {
//       question: "What is the timeline advantage for matching the 3Cs framework?",
//       answer: "By evaluating your Colleges, Courses, and Careers (the 3Cs) early, we avoid generic application pipelines. We map your long-term career goals back to highly specific niche courses, ensuring your essays don't look like a copy-paste template, which radically maximizes your acceptance and funding probabilities."
//     }
//   ];

//   return (
//     <div className="bg-gradient-to-br from-blue-100 via-white to-blue-200 py-24 border-t border-blue-200/50">
//       <section className="text-gray-600 body-font">
//         <div className="container mx-auto px-5 max-w-6xl">
          
//           {/* Section Header */}
//           <div className="text-center mb-16">
//             <div className="mx-auto w-fit rounded-4xl bg-white/60 px-4 py-1 font-extrabold backdrop-blur-md shadow-sm border border-blue-300 text-xs tracking-wider text-blue-800 uppercase mb-3">
//               Final Blueprint
//             </div>
//             <h2 className="sm:text-5xl text-3xl font-bold text-gray-900 mb-4 tracking-tight">
//               Clear Your Doubts, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">Secure Your Seat</span>
//             </h2>
//           </div>

//           {/* Core Two-Column Layout */}
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
//             {/* Left Column: Interactive Technical FAQs Accordion */}
//             <div className="lg:col-span-6 space-y-4">
//               <h3 className="text-xl font-bold text-gray-900 mb-4 px-1">Frequently Asked Strategic Questions</h3>
              
//               {faqData.map((faq, idx) => {
//                 const isOpen = openFaq === idx;
//                 return (
//                   <div 
//                     key={idx} 
//                     className="bg-white/80 backdrop-blur-sm border border-blue-100/80 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
//                   >
//                     <button
//                       onClick={() => setOpenFaq(isOpen ? -1 : idx)}
//                       className="w-full text-left px-6 py-4 flex justify-between items-center gap-4 font-bold text-gray-800 hover:text-blue-700 transition-colors duration-200"
//                     >
//                       <span className="text-sm sm:text-base">{faq.question}</span>
//                       <span className={`text-xl transform transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#6A0DAD]' : 'text-[#3B4CCA]'}`}>
//                         ＋
//                       </span>
//                     </button>
                    
//                     <div 
//                       className={`transition-all duration-300 ease-in-out overflow-hidden ${
//                         isOpen ? 'max-h-[200px] border-t border-blue-50 bg-white/40' : 'max-h-0'
//                       }`}
//                     >
//                       <p className="px-6 py-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* Right Column: High-Converting Premium CTA Card with Direct Link */}
//             <div className="lg:col-span-6 bg-white/90 backdrop-blur-md border border-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center flex flex-col items-center justify-center min-h-[380px]">
//               {/* Subtle top decoration bar matching your primary button gradient */}
//               <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]" />
              
//               <div className="mb-8 max-w-md">
//                 <span className="inline-block text-[10px] font-bold text-[#3B4CCA] bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100 mb-4">
//                   Boutique 1:10 Mentorship Slots
//                 </span>
//                 <h3 className="text-3xl font-black text-gray-900 tracking-tight">Ready to Engineer Your Master's Profile?</h3>
//                 <p className="text-sm text-gray-600 mt-4 leading-relaxed">
//                   Skip the generic templates. Secure an exclusive strategy session with our top global counselors to structure your target list, academic spikes, and fellowship roadmap.
//                 </p>
//               </div>

//               {/* Direct Anchor Navigation Button */}
//               <div className="w-full max-w-sm">
//                 <a
//                   href="/contact"
//                   style={{
//                     animation: 'glowPulse 2s infinite',
//                     boxShadow: '0 0 12px rgba(106, 13, 173, 0.4)',
//                     display: 'flex'
//                   }}
//                   className="items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3.5 px-8 rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:brightness-110 w-full"
//                 >
//                   Book a 1:1 Session
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                   </svg>
//                 </a>
//               </div>

//             </div>

//           </div>

//          </div>
//       </section>
//     </div>
//   );
// }


'use client';

import React, { useState } from 'react';

export default function FaqForm() {
  const [openFaq, setOpenFaq] = useState(0);

  const faqData = [
    // {
    //   question: "How does Uni Discovery maximize funding or secure 100% tuition waivers?",
    //   answer: "We focus on positioning your profile for Graduate Assistantships (GA) and Teaching Assistantships (TA). By identifying specific professors whose research aligns with your projects and optimizing your technical narrative, we help you secure department-level waivers and stipends directly rather than relying solely on general merit scholarship pools."
    // },
    {
      question: "Can I apply to Top 30 global universities if I have a lower or non-traditional GPA?",
      answer: "Absolutely. Admissions committees look at your profile holistically. If your GPA isn't perfect, we balance it by building an 'Academic Spike'—focusing on original research, strong academic writing, or specialized projects within your field. This directly proves your critical thinking and core capabilities to evaluation panels, compensating for a lower aggregate score."
    },
    {
      question: "How do you handle GRE/GMAT waivers without diluting profile strength?",
      answer: "When applying with a test waiver, your Statement of Purpose (SOP) and Letters of Recommendation (LOR) must carry heavier quantitative proof. We map out your undergraduate transcripts to highlight specific high-grade performances in advanced math, statistical modeling, or core technical coursework to satisfy the admissions team's data prerequisites."
    },
    {
      question: "What is the timeline advantage for matching the 3Cs framework?",
      answer: "By evaluating your Colleges, Courses, and Careers (the 3Cs) early, we avoid generic application pipelines. We map your long-term career goals back to highly specific niche courses, ensuring your essays don't look like a copy-paste template, which radically maximizes your acceptance and funding probabilities."
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-100 via-white to-blue-200 py-24 border-t border-blue-200/50">
      <section className="text-gray-600 body-font">
        <div className="container mx-auto px-5 max-w-6xl">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="mx-auto w-fit rounded-4xl bg-white/60 px-4 py-1 font-extrabold backdrop-blur-md shadow-sm border border-blue-300 text-xs tracking-wider text-blue-800 uppercase mb-3">
              Final Blueprint
            </div>
            <h2 className="sm:text-5xl text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              Clear Your Doubts, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">Secure Your Seat</span>
            </h2>
          </div>

          {/* Core Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Interactive Technical FAQs Accordion */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4 px-1">Frequently Asked Strategic Questions</h3>
              
              {faqData.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="bg-white/80 backdrop-blur-sm border border-blue-100/80 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full text-left px-6 py-4 flex justify-between items-center gap-4 font-bold text-gray-800 hover:text-blue-700 transition-colors duration-200"
                    >
                      <span className="text-sm sm:text-base">{faq.question}</span>
                      <span className={`text-xl transform transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#6A0DAD]' : 'text-[#3B4CCA]'}`}>
                        ＋
                      </span>
                    </button>
                    
                    <div 
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? 'max-h-[200px] border-t border-blue-50 bg-white/40' : 'max-h-0'
                      }`}
                    >
                      <p className="px-6 py-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: High-Converting Premium CTA Card with Direct Link */}
            <div className="lg:col-span-6 bg-white/90 backdrop-blur-md border border-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center flex flex-col items-center justify-center min-h-[380px]">
              {/* Subtle top decoration bar matching your primary button gradient */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]" />
              
              <div className="mb-8 max-w-md">
                <span className="inline-block text-[10px] font-bold text-[#3B4CCA] bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100 mb-4">
                  Boutique 1:10 Mentorship Slots
                </span>
                <h3 className="text-3xl font-black text-gray-900 tracking-tight">Ready to Engineer Your Master/ MBA Profile?</h3>
                <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                  Skip the generic templates. Secure an exclusive strategy session with our top global counselors to structure your target list, academic spikes, and fellowship roadmap.
                </p>
              </div>

              {/* Direct Anchor Navigation Button */}
              <div className="w-full max-w-sm">
                <a
                  href="/contact"
                  style={{
                    animation: 'glowPulse 2s infinite',
                    boxShadow: '0 0 12px rgba(106, 13, 173, 0.4)',
                    display: 'flex'
                  }}
                  className="items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3.5 px-8 rounded-xl text-lg font-bold shadow-lg transform transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:brightness-110 w-full"
                >
                  Book a 1:1 Session
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

            </div>

          </div>

         </div>
      </section>
    </div>
  );
}
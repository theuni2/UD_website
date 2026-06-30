// "use client";

// import React, { useState } from 'react';

// // Static database of destination requirements matching Uni Discovery's 3Cs guidelines
// const EVALUATOR_CRITERIA = {
//   USA: {
//     minGpa: 8.5,
//     testWaiverExp: 3,
//     bestFits: ["Ivy League / T30", "STEM-designated tracks"],
//     guidance: "High correlation with technical research papers or capstone spikes. STEM OPT grants up to 36 months of stay-back."
//   },
//   UK: {
//     minGpa: 7.8,
//     testWaiverExp: 2,
//     bestFits: ["G5 / Russell Group", "1-Year Masters"],
//     guidance: "Admissions prioritize academic depth. IELTS waivers are highly attainable if undergraduate instruction was entirely in English."
//   },
//   Singapore: {
//     minGpa: 8.7,
//     testWaiverExp: 4,
//     bestFits: ["NUS / NTU / SMU", "Tech & Finance Hubs"],
//     guidance: "Extremely GPA-sensitive. Bridging the gap requires an impactful industrial project or research publications."
//   },
//   Europe: {
//     minGpa: 7.2,
//     testWaiverExp: 2,
//     bestFits: ["Public Research Units", "TU9 (Germany) / Grandes Écoles"],
//     guidance: "Excellent low-tuition / zero-tuition English-taught opportunities. Focus heavily on curriculum mapping and credit matching."
//   }
// };

// export default function MastersProfileEvaluator() {
//   const [activeTab, setActiveTab] = useState('colleges');
//   const [destination, setDestination] = useState('USA');
//   const [cgpa, setCgpa] = useState(7.5);
//   const [workExp, setWorkExp] = useState(1);
//   const [hasGRE, setHasGRE] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   // Dynamic real-time analysis calculator
//   const targetConfig = EVALUATOR_CRITERIA[destination];
//   const isGpaMet = cgpa >= targetConfig.minGpa;
//   const isWaiverProbable = workExp >= targetConfig.testWaiverExp;

//   let confidenceLevel = "Emerging Strategy Bracket";
//   let confidenceColor = "text-orange-500 bg-orange-50 border-orange-200";
  
//   if (isGpaMet && (workExp > 1 || hasGRE)) {
//     confidenceLevel = "High-Probability Top-Tier Bracket";
//     confidenceColor = "text-emerald-600 bg-emerald-50 border-emerald-200";
//   } else if (isGpaMet || workExp >= 2) {
//     confidenceLevel = "Strong Competitive Bracket";
//     confidenceColor = "text-blue-600 bg-blue-50 border-blue-200";
//   }

//   return (
//     <div className="relative min-h-screen bg-gradient-to-b from-blue-100/50 via-white to-blue-50 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" id="eligibility">
      
//       {/* Inline animations matching the glow states of the Uni Discovery template */}
//       <style dangerouslySetInnerHTML={{ __html: `
//         @keyframes customPulse {
//           0%, 100% { transform: scale(1); opacity: 0.8; }
//           50% { transform: scale(1.05); opacity: 1; }
//         }
//         .glowing-badge {
//           animation: customPulse 3s ease-in-out infinite;
//         }
//       `}} />

//       <div className="max-w-7xl mx-auto">
        
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1 text-xs font-bold text-orange-600 border border-orange-500/20 mb-4">
//             ⚡ Built for Global Aspirations
//           </div>
//           <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
//             How We Optimize Your <span className="text-[#6A0DAD]">Admission Outcomes</span>
//           </h2>
//           <p className="mt-4 text-base sm:text-lg text-gray-600">
//             Generic consultants use cookie-cutter checklists. At Uni Discovery, we align your unique academic profile with structural target indicators before you hit send.
//           </p>
//         </div>

//         {/* Dynamic Dual Grid Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
//           {/* Left Column: The 3Cs Framework Tab Panel */}
//           {}
//           <div className="lg:col-span-6 bg-white/60 backdrop-blur-md border border-blue-200/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
//             <div>
//               <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase">Admissions Architecture</span>
//               <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-6">The Uni Discovery 3Cs Model</h3>
              
//               {/* Tab Selector Buttons */}
//               <div className="flex gap-2 p-1.5 bg-gray-100/80 rounded-2xl mb-8">
//                 {['colleges', 'courses', 'careers'].map((tab) => (
//                   <button
//                     key={tab}
//                     onClick={() => setActiveTab(tab)}
//                     className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
//                       activeTab === tab 
//                         ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white shadow-md'
//                         : 'text-gray-500 hover:text-gray-800'
//                     }`}
//                   >
//                     {tab}
//                   </button>
//                 ))}
//               </div>

//               {/* Dynamic Content Switching with transition placeholders */}
//               <div className="min-h-[220px]">
//                 {activeTab === 'colleges' && (
//                   <div className="space-y-4">
//                     <h4 className="text-lg font-bold text-gray-900">1. Colleges (Targeting the Top 30)</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">
//                       We map your parameters against Ivy League, G5, and Russell Group standards. Rather than guessing, we evaluate your profile strength mathematically, separating dream targets from reliable fallbacks.
//                     </p>
//                     <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
//                       <p className="text-xs font-bold text-[#3B4CCA]">Placement Vector:</p>
//                       <p className="text-xs text-gray-600 mt-1">Direct feedback integration based on historical outcomes from Harvard, Columbia, Oxford, and LBS.</p>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'courses' && (
//                   <div className="space-y-4">
//                     <h4 className="text-lg font-bold text-gray-900">2. Courses (Curriculum Alignment)</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">
//                       Top programs look for specific credit matches. We assist with course bridging, highlight technical projects, and configure your undergraduate academic syllabus to stand out in front of admissions committees.
//                     </p>
//                     <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
//                       <p className="text-xs font-bold text-orange-600">Syllabus Match Rate:</p>
//                       <p className="text-xs text-gray-600 mt-1">Analysis of your math, programming, or economics modules to ensure direct alignment with overseas program prerequisites.</p>
//                     </div>
//                   </div>
//                 )}

//                 {activeTab === 'careers' && (
//                   <div className="space-y-4">
//                     <h4 className="text-lg font-bold text-gray-900">3. Careers (Maximum Stay-back Strategy)</h4>
//                     <p className="text-sm text-gray-600 leading-relaxed">
//                       We coordinate your admission target with career pathways. For instance, optimizing your US choices specifically around STEM-designated tracks to lock in a 3-year OPT visa.
//                     </p>
//                     <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
//                       <p className="text-xs font-bold text-[#6A0DAD]">Post-Study ROI:</p>
//                       <p className="text-xs text-gray-600 mt-1">Analyzing employment report statistics to target hubs like Silicon Valley, London FinTech, or Frankfurt Corporate Centers.</p>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="pt-6 border-t border-gray-100 mt-6">
//               <p className="text-xs text-gray-500 italic">Developed under the direct advisory cell of Ivy League mentors.</p>
//             </div>
//           </div>

//           {/* Right Column: Interactive Profile strength tool */}
//           {}
//           <div className="lg:col-span-6 bg-white border border-blue-200/50 rounded-3xl p-8 shadow-md flex flex-col justify-between">
//             <div>
//               <div className="flex justify-between items-center mb-6">
//                 <div>
//                   <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">Assessment Hub</span>
//                   <h3 className="text-2xl font-bold text-gray-900 mt-1">Master's Evaluation Tool</h3>
//                 </div>
//                 <div className="w-2.5 h-2.5 rounded-full bg-[#3B4CCA] glowing-badge" />
//               </div>

//               <div className="space-y-6">
                
//                 {/* Target Region Select */}
//                 <div>
//                   <label className="block text-xs font-bold uppercase text-gray-500 tracking-wider mb-2.5">Target Destination</label>
//                   <div className="grid grid-cols-4 gap-2">
//                     {Object.keys(EVALUATOR_CRITERIA).map((reg) => (
//                       <button
//                         key={reg}
//                         type="button"
//                         onClick={() => setDestination(reg)}
//                         className={`py-2 px-1 rounded-xl text-center text-xs font-bold transition-all border ${
//                           destination === reg
//                             ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white border-transparent shadow-sm'
//                             : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
//                         }`}
//                       >
//                         {reg}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* CGPA Slider */}
//                 <div>
//                   <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
//                     <label>Undergraduate CGPA (Out of 10)</label>
//                     <span className="text-[#3B4CCA]">{cgpa.toFixed(1)}</span>
//                   </div>
//                   <input
//                     type="range"
//                     min="5.0"
//                     max="10.0"
//                     step="0.1"
//                     value={cgpa}
//                     onChange={(e) => setCgpa(parseFloat(e.target.value))}
//                     className="w-full accent-[#3B4CCA] bg-gray-200 h-1.5 rounded-lg appearance-none cursor-pointer"
//                   />
//                 </div>

//                 {/* Experience Slider */}
//                 <div>
//                   <div className="flex justify-between text-xs font-bold text-gray-700 mb-2">
//                     <label>Full-time Work Experience</label>
//                     <span className="text-[#3B4CCA]">{workExp === 5 ? '5+ Years' : `${workExp} Year${workExp !== 1 ? 's' : ''}`}</span>
//                   </div>
//                   <input
//                     type="range"
//                     min="0"
//                     max="5"
//                     step="1"
//                     value={workExp}
//                     onChange={(e) => setWorkExp(parseInt(e.target.value))}
//                     className="w-full accent-[#3B4CCA] bg-gray-200 h-1.5 rounded-lg appearance-none cursor-pointer"
//                   />
//                 </div>

//                 {/* GRE Taken Status Toggle */}
//                 <div className="flex items-center justify-between pt-2">
//                   <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Has taken / plans to take the GRE?</span>
//                   <button 
//                     type="button"
//                     onClick={() => setHasGRE(!hasGRE)}
//                     className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
//                       hasGRE ? 'bg-[#6A0DAD]' : 'bg-gray-200'
//                     }`}
//                   >
//                     <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
//                       hasGRE ? 'translate-x-6' : 'translate-x-1'
//                     }`} />
//                   </button>
//                 </div>

//                 {/* Interactive Outcome Box */}
//                 <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 mt-6 space-y-3">
//                   <div className="flex items-center justify-between">
//                     <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">Interactive Assessment</span>
//                     <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${confidenceColor}`}>
//                       {confidenceLevel}
//                     </span>
//                   </div>
//                   <h4 className="text-sm font-bold text-gray-900">
//                     Ideal Fit: <span className="text-[#3B4CCA]">{targetConfig.bestFits.join(" or ")}</span>
//                   </h4>
//                   <p className="text-xs text-gray-600 leading-relaxed">
//                     {targetConfig.guidance}
//                   </p>
                  
//                   {isWaiverProbable && (
//                     <div className="bg-emerald-50/60 text-emerald-800 text-[11px] font-semibold p-2.5 rounded-lg border border-emerald-100 flex items-center gap-2">
//                       <span>🎉</span>
//                       <span>High probability of securing standardized test/language waivers.</span>
//                     </div>
//                   )}
//                 </div>

//               </div>
//             </div>

//             <div className="mt-8">
//               {!submitted ? (
//                 <button
//                   type="button"
//                   onClick={() => setSubmitted(true)}
//                   className="w-full py-3 px-4 rounded-xl text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-sm font-bold shadow-md transform transition-all duration-300 hover:scale-[1.01] hover:brightness-110"
//                 >
//                   Unlock Detailed Shortlist Strategy
//                 </button>
//               ) : (
//                 <div className="text-center py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
//                   <p className="text-xs text-emerald-800 font-bold">✨ Parameters mapped! Our academic cell will schedule your 1:1 roadmap discussion.</p>
//                 </div>
//               )}
//             </div>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }


"use client";

import React, { useState } from 'react';

export default function MastersProfileEvaluator() {
  const [activeTab, setActiveTab] = useState('colleges');

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-100/50 via-white to-blue-50 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" id="eligibility">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1 text-xs font-bold text-orange-600 border border-orange-500/20 mb-4">
            ⚡ Built for Global Aspirations
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            How We Optimize Your <span className="text-[#6A0DAD]">Admission Outcomes</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            Generic consultants use cookie-cutter checklists. At Uni Discovery, we align your unique academic profile with structural target indicators before you hit send.
          </p>
        </div>

        {/* Dynamic Dual Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: The 3Cs Framework Tab Panel */}
          <div className="lg:col-span-6 bg-white/60 backdrop-blur-md border border-blue-200/50 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase">Admissions Architecture</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-6">The Uni Discovery 3Cs Model</h3>
              
              {/* Tab Selector Buttons */}
              <div className="flex gap-2 p-1.5 bg-gray-100/80 rounded-2xl mb-8">
                {['colleges', 'courses', 'careers'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                      activeTab === tab 
                        ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white shadow-md'
                        : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Dynamic Content Switching */}
              <div className="min-h-[220px]">
                {activeTab === 'colleges' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">1. Colleges (Targeting the Top 30)</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      We map your parameters against Ivy League, G5, and Russell Group standards. Rather than guessing, we evaluate your profile strength mathematically, separating dream targets from reliable fallbacks.
                    </p>
                    <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                      <p className="text-xs font-bold text-[#3B4CCA]">Placement Vector:</p>
                      <p className="text-xs text-gray-600 mt-1">Direct feedback integration based on historical outcomes from Harvard, Columbia, Oxford, and LBS.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'courses' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">2. Courses (Curriculum Alignment)</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Top programs look for specific credit matches. We assist with course bridging, highlight technical projects, and configure your undergraduate academic syllabus to stand out in front of admissions committees.
                    </p>
                    <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                      <p className="text-xs font-bold text-orange-600">Syllabus Match Rate:</p>
                      <p className="text-xs text-gray-600 mt-1">Analysis of your chosen academic discipline or field of study to ensure direct alignment with overseas program prerequisites.</p>
                    </div>
                  </div>
                )}

                {activeTab === 'careers' && (
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-gray-900">3. Careers (Maximum Stay-back Strategy)</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      We coordinate your admission target with career pathways. For instance, optimizing your US choices specifically around STEM-designated tracks to lock in a 3-year OPT visa.
                    </p>
                    <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                      <p className="text-xs font-bold text-[#6A0DAD]">Post-Study ROI:</p>
                      <p className="text-xs text-gray-600 mt-1">Analyzing employment report statistics to target hubs like Silicon Valley, London FinTech, or Frankfurt Corporate Centers.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 mt-6">
              <p className="text-xs text-gray-500 italic">Developed under the direct advisory cell of Ivy League mentors.</p>
            </div>
          </div>

          {/* Right Column: High-Impact Editorial Campus Image */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-xl min-h-[400px] lg:min-h-full flex flex-col justify-end p-8 group">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop" 
              alt="Elite university campus building representing global Master's admissions pathways" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark premium vignette layer for readable text layout */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            
            {/* Visual Callout Details */}
            <div className="relative z-10 text-white space-y-3">
              <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase border border-white/10">
                Institutional Framework
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                Engineering Admissions Spikes That Command Attention
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-md">
                Our custom curriculum audits find hidden gaps in your profile and build compelling narratives that make your application clear, undeniable, and highly fundable.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
// 'use client';

// import React, { useState } from 'react';

// export default function MastersNarrativeComparison() {
//   const [activeExample, setActiveExample] = useState('cs'); // 'cs' (Computer Science) or 'biz' (Business Analytics)

//   const comparisonData = {
//     them: {
//       title: "Mass-Market Agencies",
//       desc: "Rely on high-volume templated processes that treat every candidate like a checklist.",
//       points: [
//         "Use generic, fill-in-the-blank SOP templates downloaded from the internet.",
//         "Focus only on dry listings of your GPA, test scores, and basic resumes.",
//         "SOPs are written by outsourced content writers with no admissions expertise.",
//         "Zero tracking or matching of prerequisite academic syllabus modules."
//       ]
//     },
//     us: {
//       title: "Uni Discovery Boutique Cell",
//       desc: "A highly customized narrative pipeline designed to build and elevate your 'Academic Spike'.",
//       points: [
//         "100% original, story-driven personal statement architectures tailored to your voice.",
//         "We build tangible spikes: mapping papers, projects, and research profiles.",
//         "Evaluated directly by ex-admissions officers and Ivy League/Top 30 alumni.",
//         "Complete curriculum matching and syllabus bridging to avoid credit rejections."
//       ]
//     }
//   };

//   const essayTransformation = {
//     cs: {
//       label: "STEM / Computer Science Track",
//       before: "I have always been interested in computer science since childhood, when my parents bought me my first computer. I loved playing games and wanted to know how software worked. In college, I chose IT and did well in my database courses...",
//       after: "By designing a parallel-processing compiler optimization for my undergraduate thesis, I resolved a 14% memory bottleneck in local systems. At Columbia, I plan to leverage this research within Professor Chen's Distributed Systems Lab to..."
//     },
//     biz: {
//       label: "Management / Business Analytics Track",
//       before: "I want to pursue this Master's in Business Analytics because data is the new oil. I have good communication skills and enjoyed my college internship at an IT firm. I am confident that my strong leadership skills make me an ideal candidate...",
//       after: "During my internship at AlphaCorp, I built a predictive attrition model using Python that reduced regional staff turnover by 18%. Translating raw data structures into financial action steps at LBS will allow me to scale these methodologies to..."
//     }
//   };

//   return (
//     <section className="bg-gradient-to-b from-white via-blue-50 to-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Decorative Blur Elements */}
//       <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-7xl mx-auto relative z-10">
        
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-20">
//           <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase bg-blue-100/50 px-4 py-1.5 rounded-full border border-blue-200/80">
//             Admissions Engineering
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mt-6 leading-tight">
//             The Narrative Portfolio <br />
//             <span className="animated-gradient-text">vs. Generic Applications</span>
//           </h2>
//           <p className="mt-4 text-base sm:text-lg text-gray-600">
//             Elite universities (Top 30 US, Russell Group, NUS/NTU) reject boilerplate applications instantly. We completely redesign your profile narrative around a structured academic hook.
//           </p>
//         </div>

//         {}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch mb-20">
          
//           {/* Them: Mass-Market Card */}
//           <div className="bg-white/80 backdrop-blur-sm border border-red-100 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <span className="p-2 bg-red-50 text-red-500 rounded-xl">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
//                   </svg>
//                 </span>
//                 <h3 className="text-xl font-bold text-gray-800">{comparisonData.them.title}</h3>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-500 mb-8 leading-relaxed">
//                 {comparisonData.them.desc}
//               </p>

//               <ul className="space-y-4">
//                 {comparisonData.them.points.map((point, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
//                     <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">{point}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
            
//             <div className="mt-8 pt-6 border-t border-red-50 text-xs text-red-500 font-semibold uppercase tracking-wider">
//               Outcome: Risk of generic template rejection
//             </div>
//           </div>

//           {/* Us: UniDiscovery Premium Card */}
//           <div className="bg-gradient-to-br from-white to-blue-50/50 border-2 border-blue-500/30 rounded-3xl p-8 shadow-md relative overflow-hidden flex flex-col justify-between transform hover:scale-[1.01] transition-all duration-300">
//             {/* Top right gradient flash */}
//             <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#3B4CCA]/10 to-[#6A0DAD]/10 rounded-bl-full pointer-events-none" />

//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <span className="p-2 bg-emerald-50 text-emerald-500 rounded-xl">
//                   <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
//                   </svg>
//                 </span>
//                 <h3 className="text-xl font-bold text-gray-900">{comparisonData.us.title}</h3>
//               </div>
//               <p className="text-xs sm:text-sm text-gray-600 mb-8 leading-relaxed">
//                 {comparisonData.us.desc}
//               </p>

//               <ul className="space-y-4">
//                 {comparisonData.us.points.map((point, i) => (
//                   <li key={i} className="flex items-start gap-3">
//                     <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
//                     <span className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">{point}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="mt-8 pt-6 border-t border-blue-100 text-xs text-[#3B4CCA] font-bold uppercase tracking-wider flex justify-between items-center">
//               <span>Outcome: Standout, high-yield acceptances</span>
//               <span className="text-[10px] bg-blue-100 text-[#3B4CCA] px-2 py-0.5 rounded uppercase font-bold">Boutique</span>
//             </div>
//           </div>

//         </div>

//         {}
//         <div className="bg-white border border-blue-100 rounded-3xl p-6 sm:p-10 shadow-lg">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
//             <div>
//               <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Interactive Transformation</span>
//               <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">Statement of Purpose Blueprint</h3>
//             </div>
            
//             {/* Sector toggles */}
//             <div className="flex bg-gray-100/80 p-1.5 rounded-xl self-stretch md:self-auto">
//               <button
//                 onClick={() => setActiveExample('cs')}
//                 className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all ${
//                   activeExample === 'cs'
//                     ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white shadow-sm'
//                     : 'text-gray-500 hover:text-gray-800'
//                 }`}
//               >
//                 {essayTransformation.cs.label}
//               </button>
//               <button
//                 onClick={() => setActiveExample('biz')}
//                 className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all ${
//                   activeExample === 'biz'
//                     ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white shadow-sm'
//                     : 'text-gray-500 hover:text-gray-800'
//                 }`}
//               >
//                 {essayTransformation.biz.label}
//               </button>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
//             {/* Before Panel */}
//             <div className="bg-rose-50/40 border border-rose-100/80 rounded-2xl p-6 relative">
//               <span className="absolute top-4 right-4 text-[10px] font-bold text-red-500 bg-red-100/50 px-2.5 py-0.5 rounded border border-red-200 uppercase tracking-wide">
//                 Generic Template Draft
//               </span>
//               <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">Before Transformation</h4>
//               <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-serif italic">
//                 "{essayTransformation[activeExample].before}"
//               </p>
//             </div>

//             {/* After Panel */}
//             <div className="bg-gradient-to-r from-[#3B4CCA]/5 to-[#6A0DAD]/5 border border-blue-200 rounded-2xl p-6 relative transform transition-transform duration-300 hover:scale-[1.01]">
//               <span className="absolute top-4 right-4 text-[10px] font-bold text-emerald-600 bg-emerald-100/50 px-2.5 py-0.5 rounded border border-emerald-200 uppercase tracking-wide">
//                 UniDiscovery Engineered
//               </span>
//               <h4 className="text-sm font-bold text-[#3B4CCA] mb-4 uppercase tracking-wider">After Transformation</h4>
//               <p className="text-xs sm:text-sm text-gray-800 font-semibold leading-relaxed">
//                 "{essayTransformation[activeExample].after}"
//               </p>
//             </div>
//           </div>
          
//           <div className="mt-8 text-center">
//             <p className="text-xs text-gray-500 italic">
//               *Real transformations matching successful application profiles compiled for Oxford, Stanford, NUS, and Columbia.
//             </p>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }

'use client';

import React, { useState } from 'react';

export default function MastersNarrativeComparison() {
  const [activeExample, setActiveExample] = useState('cs'); // 'cs', 'biz', 'socialScience', or 'llm'

  const comparisonData = {
    them: {
      title: "Mass-Market Agencies",
      desc: "Rely on high-volume templated processes that treat every candidate like a checklist.",
      points: [
        "Use generic, fill-in-the-blank SOP templates downloaded from the internet.",
        "Focus only on dry listings of your GPA, test scores, and basic resumes.",
        "SOPs are written by outsourced content writers with no admissions expertise.",
        "Zero tracking or matching of prerequisite academic syllabus modules."
      ]
    },
    us: {
      title: "Uni Discovery Boutique Cell",
      desc: "A highly customized narrative pipeline designed to build and elevate your 'Academic Spike'.",
      points: [
        "100% original, story-driven personal statement architectures tailored to your voice.",
        "We build tangible spikes: mapping papers, projects, and research profiles.",
        "Evaluated directly by ex-admissions officers and Ivy League/Top 30 alumni.",
        "Complete curriculum matching and syllabus bridging to avoid credit rejections."
      ]
    }
  };

  const essayTransformation = {
    cs: {
      label: "STEM / Computer Science",
      before: "I have always been interested in computer science since childhood, when my parents bought me my first computer. I loved playing games and wanted to know how software worked. In college, I chose IT and did well in my database courses...",
      after: "By designing a parallel-processing compiler optimization for my undergraduate thesis, I resolved a 14% memory bottleneck in local systems. At Columbia, I plan to leverage this research within Professor Chen's Distributed Systems Lab to..."
    },
    biz: {
      label: "Management / Business Analytics",
      before: "I want to pursue this Master's in Business Analytics because data is the new oil. I have good communication skills and enjoyed my college internship at an IT firm. I am confident that my strong leadership skills make me an ideal candidate...",
      after: "During my internship at AlphaCorp, I built a predictive attrition model using Python that reduced regional staff turnover by 18%. Translating raw data structures into financial action steps at LBS will allow me to scale these methodologies to..."
    },
    socialScience: {
      label: "Social Sciences",
      before: "I chose social policy because I have always wanted to help people and fight for equality. During my undergraduate studies, I took several courses on societal structures and completed an internship at a local NGO where I observed community dynamics...",
      after: "My field ethnographic research on localized zoning laws highlighted how bureaucratic friction systematically design-excludes micro-commercial ecosystems. At LSE, I intend to bridge comparative sociology with econometric data modeling to evaluate..."
    },
    llm: {
      label: "LLM (Law)",
      before: "I am applying for an LLM because I want to expand my legal horizons and study international law. I worked hard to get top marks in my constitutional law class and did a standard internship where I sat in on litigation and assisted with writing briefs...",
      after: "Focusing on the intersection of sovereign immunity and cross-border digital assets, my research analyzed jurisdictional friction in bilateral trade treaties. At Oxford, I intend to evaluate emerging regulatory frameworks under the Commercial Law Centre to..."
    }
  };

  return (
    <section className="bg-gradient-to-b from-white via-blue-50 to-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blur Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase bg-blue-100/50 px-4 py-1.5 rounded-full border border-blue-200/80">
            Admissions Engineering
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mt-6 leading-tight">
            The Narrative Portfolio <br />
            <span className="text-[#6A0DAD]">vs. Generic Applications</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            Elite universities (Top 30 US, Russell Group, NUS/NTU) reject boilerplate applications instantly. We completely redesign your profile narrative around a structured academic hook.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch mb-20">
          
          {/* Them: Mass-Market Card */}
          <div className="bg-white/80 backdrop-blur-sm border border-red-100 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-red-50 text-red-500 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-800">{comparisonData.them.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 mb-8 leading-relaxed">
                {comparisonData.them.desc}
              </p>

              <ul className="space-y-4">
                {comparisonData.them.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-gray-600 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-8 pt-6 border-t border-red-50 text-xs text-red-500 font-semibold uppercase tracking-wider">
              Outcome: Risk of generic template rejection
            </div>
          </div>

          {/* Us: UniDiscovery Premium Card */}
          <div className="bg-gradient-to-br from-white to-blue-50/50 border-2 border-blue-500/30 rounded-3xl p-8 shadow-md relative overflow-hidden flex flex-col justify-between transform hover:scale-[1.01] transition-all duration-300">
            {/* Top right gradient flash */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#3B4CCA]/10 to-[#6A0DAD]/10 rounded-bl-full pointer-events-none" />

            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="p-2 bg-emerald-50 text-emerald-500 rounded-xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <h3 className="text-xl font-bold text-gray-900">{comparisonData.us.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-8 leading-relaxed">
                {comparisonData.us.desc}
              </p>

              <ul className="space-y-4">
                {comparisonData.us.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-blue-100 text-xs text-[#3B4CCA] font-bold uppercase tracking-wider flex justify-between items-center">
              <span>Outcome: Standout, high-yield acceptances</span>
              <span className="text-[10px] bg-blue-100 text-[#3B4CCA] px-2 py-0.5 rounded uppercase font-bold">Boutique</span>
            </div>
          </div>

        </div>

        {/* Interactive Comparison Segment */}
        <div className="bg-white border border-blue-100 rounded-3xl p-6 sm:p-10 shadow-lg">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-8">
            <div>
              <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Interactive Transformation</span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">Statement of Purpose Blueprint</h3>
            </div>
            
            {/* Sector toggles */}
            <div className="flex flex-wrap bg-gray-100/80 p-1.5 rounded-xl self-stretch xl:self-auto gap-1">
              {(Object.keys(essayTransformation)).map((trackKey) => (
                <button
                  key={trackKey}
                  onClick={() => setActiveExample(trackKey)}
                  className={`flex-1 xl:flex-none px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeExample === trackKey
                      ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {essayTransformation[trackKey].label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Before Panel */}
            <div className="bg-rose-50/40 border border-rose-100/80 rounded-2xl p-6 relative">
              <span className="absolute top-4 right-4 text-[10px] font-bold text-red-500 bg-red-100/50 px-2.5 py-0.5 rounded border border-red-200 uppercase tracking-wide">
                Generic Template Draft
              </span>
              <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider">Before Transformation</h4>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-serif italic">
                "{essayTransformation[activeExample].before}"
              </p>
            </div>

            {/* After Panel */}
            <div className="bg-gradient-to-r from-[#3B4CCA]/5 to-[#6A0DAD]/5 border border-blue-200 rounded-2xl p-6 relative transform transition-transform duration-300 hover:scale-[1.01]">
              <span className="absolute top-4 right-4 text-[10px] font-bold text-emerald-600 bg-emerald-100/50 px-2.5 py-0.5 rounded border border-emerald-200 uppercase tracking-wide">
                Uni Discovery Engineered
              </span>
              <h4 className="text-sm font-bold text-[#3B4CCA] mb-4 uppercase tracking-wider">After Transformation</h4>
              <p className="text-xs sm:text-sm text-gray-800 font-semibold leading-relaxed">
                "{essayTransformation[activeExample].after}"
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500 italic">
              *Real transformations matching successful application profiles compiled for Oxford, Stanford, LSE, and Columbia.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
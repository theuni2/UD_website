// 'use client';


// import React, { useState } from 'react';

// const timelineAnimationStyles = `
//   @keyframes lineDraw {
//     from { height: 0%; }
//     to { height: 100%; }
//   }
//   @keyframes dotPulse {
//     0%, 100% { transform: scale(1); opacity: 1; }
//     50% { transform: scale(1.3); opacity: 0.8; }
//   }
//   .animate-line-draw {
//     animation: lineDraw 1.5s ease-out forwards;
//   }
//   .animate-dot-pulse {
//     animation: dotPulse 2s infinite;
//   }
// `;

// export default function MastersTimeline() {
//   const [activeStep, setActiveStep] = useState(0);

//   const timelinePhases = [
//     {
//       months: "Step 1",
//       badge: "Diagnostics & Alignment",
//       title: "Profile Spike & 3Cs Mapping",
//       tagline: "Uncovering your unique academic and leadership narrative blueprint.",
//       desc: "Before drafting a single line of your application, we dissect your transcripts, capstones, and project history. We match your quantitative variables against actual Ivy/Russell Group prerequisite modules to build a baseline profile spike.",
//       deliverables: [
//         "Curriculum alignment & syllabus credit bridging analysis",
//         "Target shortlist mapping (Ambitious, Competitive, Safe)",
//         "Research topic selection & project advisor matching",
//         "ORCID profile setup and academic portfolio diagnostics"
//       ],
//       spikeFocus: "Aligning your undergraduate mathematics and computing credits precisely to top-tier quantitative prerequisites.",
//       svgIcon: (
//         <svg className="w-full h-full text-[#3B4CCA]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="opacity-30" />
//           <path d="M50 20 V80 M20 50 H80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//           <circle cx="50" cy="50" r="10" className="fill-[#3B4CCA]/10 stroke-[#3B4CCA]" strokeWidth="2" />
//           <path d="M30 30 L40 40 M70 30 L60 40 M30 70 L40 60 M70 70 L60 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//         </svg>
//       )
//     },
//     {
//       months: "Step 2",
//       badge: "Strategic Positioning",
//       title: "SOP Architecture & LOR Strategies",
//       tagline: "Transforming dry resumes into compelling, hook-driven portfolios.",
//       desc: "We run dedicated structural storyboarding sessions to build your Statement of Purpose (SOP). Concurrently, we align your academic and corporate recommenders to validate your portfolio spikes through specific, localized metrics.",
//       deliverables: [
//         "Interactive storyboarding and structural outline development",
//         "LOR writer-brief alignment (setting metric-driven milestones)",
//         "Resume layout optimization matching elite international standard formats",
//         "Ex-admissions panel diagnostic review on early draft modules"
//       ],
//       spikeFocus: "Converting generic 'academic interest' clauses into active parallel-processing research contributions.",
//       svgIcon: (
//         <svg className="w-full h-full text-[#6A0DAD]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <rect x="25" y="20" width="50" height="60" rx="4" stroke="currentColor" strokeWidth="2" />
//           <line x1="35" y1="35" x2="65" y2="35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//           <line x1="35" y1="50" x2="55" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//           <line x1="35" y1="65" x2="60" y2="65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//           <circle cx="65" cy="55" r="8" className="fill-[#6A0DAD]/10 stroke-[#6A0DAD]" strokeWidth="2" />
//         </svg>
//       )
//     },
//     {
//       months: "Step 3",
//       badge: "Application Engineering",
//       title: "Document Iteration & Direct Submission",
//       tagline: "Flawless technical execution across portal submissions.",
//       desc: "Our boutique strategy cell coordinates final-stage essay polishing, manages transcript processing portals (such as WES evaluation protocols), and runs multi-layered verification checks prior to portal release.",
//       deliverables: [
//         "Exhaustive vocabulary, cadence, and theme reviews on all essays",
//         "WES transcript calibration and portal registration support",
//         "Application portal mapping & scholarship document structures",
//         "Early-round submission management to maximize yield advantages"
//       ],
//       spikeFocus: "Protecting unique applicant tones from automated templating and high-friction grammatical filters.",
//       svgIcon: (
//         <svg className="w-full h-full text-[#3B4CCA]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <path d="M20 70 L40 50 L60 65 L85 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//           <circle cx="85" cy="30" r="6" className="fill-[#3B4CCA] animate-dot-pulse" />
//           <line x1="20" y1="80" x2="85" y2="80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//           <line x1="20" y1="30" x2="20" y2="80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//         </svg>
//       )
//     },
//     {
//       months: "Step 4",
//       badge: "Interview & Finance",
//       title: "Interview Preps & Visas Roadmap",
//       tagline: "Locking in admissions yields and completing compliance protocols.",
//       desc: "Prepare for high-intensity behavioral and technical diagnostic interviews with top-tier alumni. Simultaneously, we assist in organizing bank sanction letters, loan options, and visa appointment files.",
//       deliverables: [
//         "1:1 Mock interview rounds with Oxford, Columbia, & LBS alumni",
//         "Funding strategy, localized loan alignments, and scholarship claims",
//         "Visa file construction (I-20 issuance trackers, CAS procedures)",
//         "Pre-departure briefing and global professional network linkage"
//       ],
//       spikeFocus: "Communicating post-graduation careers and stay-back strategies clearly in front of visa officials.",
//       svgIcon: (
//         <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
//           <rect x="20" y="30" width="60" height="45" rx="6" stroke="currentColor" strokeWidth="2" />
//           <circle cx="35" cy="52" r="6" stroke="currentColor" strokeWidth="2" />
//           <circle cx="65" cy="52" r="6" stroke="currentColor" strokeWidth="2" />
//           <path d="M45 42 H55 M45 62 H55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//           <path d="M10 45 L20 40 M90 45 L80 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
//         </svg>
//       )
//     }
//   ];

//   return (
//     <section className="bg-gradient-to-b from-white via-blue-50 to-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       <style dangerouslySetInnerHTML={{ __html: timelineAnimationStyles }} />
      
//       {/* Structural Ambient Background Blurs */}
//       <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

//       <div className="max-w-7xl mx-auto relative z-10">
        
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-20">
//           <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase bg-blue-100/50 px-4 py-1.5 rounded-full border border-blue-200/80">
//             Admissions Roadmap
//           </span>
//           <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mt-6 leading-tight">
//             The Elite 4-Step <br />
//             <span className="animated-gradient-text">Mentorship Timeline</span>
//           </h2>
//           <p className="mt-4 text-base sm:text-lg text-gray-600">
//             A systemic, step-by-step pipeline engineered to match elite international standards. Track your path from diagnostics to physical campus departure.
//           </p>
//         </div>

//         {/* Dual Column Layout Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
//           {/* Left Column: Interactive Milestone Selectors */}
//           <div className="lg:col-span-5 space-y-4">
//             {timelinePhases.map((phase, index) => {
//               const isActive = activeStep === index;
//               return (
//                 <button
//                   key={index}
//                   onClick={() => setActiveStep(index)}
//                   className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex items-start gap-4 ${
//                     isActive 
//                       ? 'bg-white border-blue-200 shadow-xl shadow-blue-100/60 scale-[1.01]' 
//                       : 'bg-white/60 border-gray-100 hover:border-blue-100 hover:bg-white/80'
//                   }`}
//                 >
//                   {/* Active Visual Indicator Strip */}
//                   <div className={`absolute top-0 left-0 w-1.5 h-full transition-all duration-300 ${
//                     isActive ? 'bg-gradient-to-b from-[#3B4CCA] to-[#6A0DAD]' : 'bg-transparent'
//                   }`} />

//                   {/* Left Column Month Banner */}
//                   <div className="flex-shrink-0 text-center w-24">
//                     <span className="text-xs font-bold text-gray-400 block uppercase tracking-wider mb-1">Timeline</span>
//                     <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg block ${
//                       isActive ? 'bg-blue-100 text-[#3B4CCA]' : 'bg-gray-100 text-gray-500'
//                     }`}>
//                       {phase.months}
//                     </span>
//                   </div>

//                   {/* Right Column Title details */}
//                   <div className="flex-grow">
//                     <div className="flex items-center gap-2 mb-1">
//                       <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
//                         isActive ? 'bg-indigo-50 border-indigo-100 text-[#3B4CCA]' : 'bg-gray-50 border-gray-100 text-gray-400'
//                       }`}>
//                         {phase.badge}
//                       </span>
//                     </div>
//                     <h3 className={`text-base font-bold transition-colors ${
//                       isActive ? 'text-gray-900' : 'text-gray-600'
//                     }`}>
//                       {phase.title}
//                     </h3>
//                   </div>
//                 </button>
//               );
//             })}
//           </div>

//           {/* Right Column: Deep-Dive Delivery Board */}
//           <div className="lg:col-span-7">
//             <div className="bg-white border border-blue-100/80 rounded-3xl p-8 sm:p-10 shadow-lg relative min-h-[520px] flex flex-col justify-between">
              
//               <div>
//                 {/* Active Header Section */}
//                 <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest block mb-1">Active Pipeline deliverables</span>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-2">
//                   {timelinePhases[activeStep].title}
//                 </h3>
//                 <p className="text-sm font-semibold text-gray-500 italic mb-6">
//                   "{timelinePhases[activeStep].tagline}"
//                 </p>

//                 {/* Sub-Description Text block */}
//                 <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-8">
//                   {timelinePhases[activeStep].desc}
//                 </p>

//                 {/* Deliverables Checklist Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
//                   {timelinePhases[activeStep].deliverables.map((item, keyIdx) => (
//                     <div key={keyIdx} className="flex items-start gap-2.5">
//                       <span className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-100 text-[#3B4CCA] flex items-center justify-center mt-0.5">
//                         <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
//                         </svg>
//                       </span>
//                       <span className="text-xs font-semibold text-gray-700 leading-tight">
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Bottom Visual Panel & Accent Spike Indicator */}
//               <div className="border-t border-blue-50 pt-6 mt-6 flex flex-col md:flex-row gap-6 items-stretch justify-between">
                
//                 {/* Strategic Hook Callout Card */}
//                 <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/30 border border-blue-100/50 rounded-2xl p-4 flex-grow md:max-w-md">
//                   <span className="text-[10px] font-extrabold text-[#3B4CCA] uppercase tracking-wider block mb-1">Academic Spike Vector</span>
//                   <p className="text-xs text-gray-600 font-medium leading-relaxed">
//                     {timelinePhases[activeStep].spikeFocus}
//                   </p>
//                 </div>

//                 {/* Interactive Dynamic SVG Display */}
//                 <div className="w-16 h-16 self-center flex-shrink-0 border border-blue-100 rounded-2xl p-2.5 bg-blue-50/20">
//                   {timelinePhases[activeStep].svgIcon}
//                 </div>

//               </div>

//             </div>
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// }

'use client';

import React, { useState } from 'react';

const timelineAnimationStyles = `
  @keyframes lineDraw {
    from { height: 0%; }
    to { height: 100%; }
  }
  @keyframes dotPulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.3); opacity: 0.8; }
  }
  .animate-line-draw {
    animation: lineDraw 1.5s ease-out forwards;
  }
  .animate-dot-pulse {
    animation: dotPulse 2s infinite;
  }
`;

export default function MastersTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  const timelinePhases = [
    {
      months: "Step 1",
      badge: "Diagnostics & Test Prep",
      title: "Profile Spike & GMAT/GRE Strategy",
      tagline: "Uncovering your academic blueprint and optimizing standardized score targets.",
      desc: "Before drafting a single line of your application, we dissect your transcripts, capstones, and project history. Simultaneously, we diagnose your quantitative and verbal baselines to build a structured GMAT/GRE milestone timeline matching global university expectations.",
      deliverables: [
        "Curriculum alignment & syllabus credit bridging analysis",
        "GMAT / GRE diagnostic performance planning & resource mapping",
        "Target shortlist profiling (Ambitious, Competitive, Safe)",
        "Research topic selection & initial profile diagnostics"
      ],
      spikeFocus: "Aligning your baseline institutional GPA with target GMAT/GRE thresholds to satisfy highly selective prerequisite filters.",
      svgIcon: (
        <svg className="w-full h-full text-[#3B4CCA]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="opacity-30" />
          <path d="M50 20 V80 M20 50 H80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="10" className="fill-[#3B4CCA]/10 stroke-[#3B4CCA]" strokeWidth="2" />
          <path d="M30 30 L40 40 M70 30 L60 40 M30 70 L40 60 M70 70 L60 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      months: "Step 2",
      badge: "Strategic Positioning",
      title: "SOP Architecture & LOR Strategies",
      tagline: "Transforming dry resumes into compelling, hook-driven portfolios.",
      desc: "We run dedicated structural storyboarding sessions to build your Statement of Purpose (SOP). Concurrently, we align your academic and corporate recommenders to validate your portfolio spikes through specific, localized metrics.",
      deliverables: [
        "Interactive storyboarding and structural outline development",
        "LOR writer brief alignment (setting metric driven milestones)",
        "Resume layout optimization matching elite international standard formats",
        "Ex-admissions panel diagnostic review on early draft modules"
      ],
      spikeFocus: "Converting generic 'academic interest' clauses into active parallel-processing research contributions.",
      svgIcon: (
        <svg className="w-full h-full text-[#6A0DAD]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="20" width="50" height="60" rx="4" stroke="currentColor" strokeWidth="2" />
          <line x1="35" y1="35" x2="65" y2="35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="35" y1="50" x2="55" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="35" y1="65" x2="60" y2="65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="65" cy="55" r="8" className="fill-[#6A0DAD]/10 stroke-[#6A0DAD]" strokeWidth="2" />
        </svg>
      )
    },
    {
      months: "Step 3",
      badge: "Application Engineering",
      title: "Document Iteration & Direct Submission",
      tagline: "Flawless technical execution across portal submissions.",
      desc: "Our boutique strategy cell coordinates final-stage essay polishing, manages transcript processing portals (such as WES evaluation protocols), and runs multi-layered verification checks prior to portal release.",
      deliverables: [
        "Exhaustive vocabulary, cadence, and theme reviews on all essays",
        "WES transcript calibration and portal registration support",
        "Application portal mapping & scholarship document structures",
        "Early round submission management to maximize yield advantages"
      ],
      spikeFocus: "Protecting unique applicant tones from automated templating and high-friction grammatical filters.",
      svgIcon: (
        <svg className="w-full h-full text-[#3B4CCA]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 70 L40 50 L60 65 L85 30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="85" cy="30" r="6" className="fill-[#3B4CCA] animate-dot-pulse" />
          <line x1="20" y1="80" x2="85" y2="80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="20" y1="30" x2="20" y2="80" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      months: "Step 4",
      badge: "External Ecosystem Network",
      title: "Relocation Logistics & Vendor Connect",
      tagline: "Warm introductions to curated marketplace experts for financing, visas, and housing.",
      desc: "Once your offer letter lands, we introduce you directly to our verified network of independent specialized vendors. They take over the heavy operational lifting—such as underwriting loans, formal embassy visa handling, and securing premium properties—so you can focus entirely on preparing for your academic transition.",
      deliverables: [
        "Direct routing to verified education loan syndicates & premium banks",
        "Warm introductions to certified, third party visa processing agencies",
        "Access to dedicated offshore student accommodation marketplaces",
        "1:1 Interview masterclasses with Top 30 alumni cell mentors"
      ],
      spikeFocus: "Connecting you directly to vetted execution partners to fast-track liquidity validation and external logistics.",
      svgIcon: (
        <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="30" width="60" height="45" rx="6" stroke="currentColor" strokeWidth="2" />
          <circle cx="35" cy="52" r="6" stroke="currentColor" strokeWidth="2" />
          <circle cx="65" cy="52" r="6" stroke="currentColor" strokeWidth="2" />
          <path d="M45 42 H55 M45 62 H55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M10 45 L20 40 M90 45 L80 40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    }
  ];

  return (
    <section className="bg-gradient-to-b from-white via-blue-50 to-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: timelineAnimationStyles }} />
      
      {/* Structural Ambient Background Blurs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#3B4CCA] uppercase bg-blue-100/50 px-4 py-1.5 rounded-full border border-blue-200/80">
            Admissions Roadmap
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mt-6 leading-tight">
            The Elite 4-Step <br />
            <span className="text-[#6A0DAD]">Mentorship Timeline</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600">
            A systemic, step-by-step pipeline engineered to match elite international standards. Track your path from diagnostics to physical campus departure.
          </p>
        </div>

        {/* Dual Column Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Milestone Selectors */}
          <div className="lg:col-span-5 space-y-4">
            {timelinePhases.map((phase, index) => {
              const isActive = activeStep === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden flex items-start gap-4 ${
                    isActive 
                      ? 'bg-white border-blue-200 shadow-xl shadow-blue-100/60 scale-[1.01]' 
                      : 'bg-white/60 border-gray-100 hover:border-blue-100 hover:bg-white/80'
                  }`}
                >
                  {/* Active Visual Indicator Strip */}
                  <div className={`absolute top-0 left-0 w-1.5 h-full transition-all duration-300 ${
                    isActive ? 'bg-gradient-to-b from-[#3B4CCA] to-[#6A0DAD]' : 'bg-transparent'
                  }`} />

                  {/* Left Column Month Banner */}
                  <div className="flex-shrink-0 text-center w-24">
                    <span className="text-xs font-bold text-gray-400 block uppercase tracking-wider mb-1">Timeline</span>
                    <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg block ${
                      isActive ? 'bg-blue-100 text-[#3B4CCA]' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {phase.months}
                    </span>
                  </div>

                  {/* Right Column Title details */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        isActive ? 'bg-indigo-50 border-indigo-100 text-[#3B4CCA]' : 'bg-gray-50 border-gray-100 text-gray-400'
                      }`}>
                        {phase.badge}
                      </span>
                    </div>
                    <h3 className={`text-base font-bold transition-colors ${
                      isActive ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                      {phase.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Delivery Board */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-blue-100/80 rounded-3xl p-8 sm:p-10 shadow-lg relative min-h-[520px] flex flex-col justify-between">
              
              <div>
                {/* Active Header Section */}
                <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest block mb-1">Active Pipeline deliverables</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {timelinePhases[activeStep].title}
                </h3>
                <p className="text-sm font-semibold text-gray-500 italic mb-6">
                  "{timelinePhases[activeStep].tagline}"
                </p>

                {/* Sub-Description Text block */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-8">
                  {timelinePhases[activeStep].desc}
                </p>

                {/* Deliverables Checklist Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {timelinePhases[activeStep].deliverables.map((item, keyIdx) => (
                    <div key={keyIdx} className="flex items-start gap-2.5">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-100 text-[#3B4CCA] flex items-center justify-center mt-0.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-xs font-semibold text-gray-700 leading-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Visual Panel & Accent Spike Indicator */}
              <div className="border-t border-blue-50 pt-6 mt-6 flex flex-col md:flex-row gap-6 items-stretch justify-between">
                
                {/* Strategic Hook Callout Card */}
                <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/30 border border-blue-100/50 rounded-2xl p-4 flex-grow md:max-w-md">
                  <span className="text-[10px] font-extrabold text-[#3B4CCA] uppercase tracking-wider block mb-1">Ecosystem Alignment</span>
                  <p className="text-xs text-gray-600 font-medium leading-relaxed">
                    {timelinePhases[activeStep].spikeFocus}
                  </p>
                </div>

                {/* Interactive Dynamic SVG Display */}
                <div className="w-16 h-16 self-center flex-shrink-0 border border-blue-100 rounded-2xl p-2.5 bg-blue-50/20">
                  {timelinePhases[activeStep].svgIcon}
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
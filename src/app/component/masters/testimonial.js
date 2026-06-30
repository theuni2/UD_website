// 'use client';

// import React, { useState } from 'react';

// export default function PlacementGrid() {
//   const [hoveredCard, setHoveredCard] = useState(null);

//   // Real verified Uni Discovery Master's admissions results data
//   const cohortPlacements = [
//     {
//       id: 1,
//       student: "Isheeta",
//       university: "UCLA",
//       program: "Master's Program",
//       funding: "🏆 $40k Dean's Tuition Fellowship",
//       tier: "Top UC Track",
//       otherAdmits: "Duke ($30k), Northwestern ($30k), UC Berkeley, Georgetown ($25k), NYU, Bristol, Durham (£10k)"
//     },
//     {
//       id: 2,
//       student: "Meher",
//       university: "University of Southern California",
//       program: "Master's Program",
//       funding: "✨ $40k Merit Scholarship",
//       tier: "Elite US Private",
//       otherAdmits: "Cornell University, UC Berkeley, Northwestern University"
//     },
//     {
//       id: 3,
//       student: "Suhana",
//       university: "Columbia University",
//       program: "Master's Program",
//       funding: "🎓 Ivy League Admit",
//       tier: "Ivy League",
//       otherAdmits: "University College London (UCL), King's College London, Boston University"
//     },
//     {
//       id: 4,
//       student: "Shivaditya",
//       university: "Imperial College Business School",
//       program: "Master's Corporate Track",
//       funding: "🇬🇧 Global Top 10 Target",
//       tier: "UK Triple-Crown",
//       otherAdmits: "LSE"
//     },
//     {
//       id: 5,
//       student: "Delrish",
//       university: "ESSEC Business School",
//       program: "Master's Management Track",
//       funding: "🇪🇺 Top Euro Business School",
//       tier: "European Tier-1",
//       otherAdmits: "NEOMA Business School"
//     },
//     {
//       id: 6,
//       student: "Shraddha",
//       university: "ESADE Business School",
//       program: "Master's Strategy Track",
//       funding: "🌟 Elite European Placement",
//       tier: "European Tier-1",
//       otherAdmits: "EADA Business School"
//     }
//   ];

//   return (
//     <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 py-24 border-t border-blue-200/40">
//       <section className="text-gray-600 body-font">
//         <div className="container mx-auto px-5 max-w-6xl">
          
//           {/* Section Header */}
//           <div className="text-center mb-16">
//             <div className="mx-auto w-fit rounded-4xl bg-white/80 px-4 py-1 font-extrabold backdrop-blur-md shadow-sm border border-blue-300 text-xs tracking-wider text-blue-800 uppercase mb-3">
//               Proven Ledger
//             </div>
//             <h2 className="sm:text-5xl text-3xl font-bold text-gray-900 mb-4 tracking-tight">
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">Testimonials</span>
//             </h2>
//             <p className="text-base leading-relaxed mx-auto lg:w-2/3 text-gray-600">
//               We translate ambitious student profiles into secure acceptances at the world's most elite Ivy League, UK, and European institutions.
//             </p>
//           </div>

//           {/* Split Screen Layout: Campaign Board + Live Results Feed */}
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
//             {/* Left Column: Premium Visual Core showcasing real numbers */}
//             <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl min-h-[450px] flex flex-col justify-end p-8 group">
//               <img 
//                 src="https://images.collegexpress.com/blog/benefits-drawbacks-attending-ivy-league-college.jpg" 
//                 alt="Students walking through top global research university campus grounds" 
//                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              
//               <div className="relative z-10 text-white space-y-4">
//                 <div className="bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-lg text-xs font-bold tracking-widest uppercase border border-white/20">
//                   Admissions Record
//                 </div>
//                 <h3 className="text-3xl font-bold tracking-tight text-white leading-tight">
//                   High-Impact Application Engineering
//                 </h3>
//                 <p className="text-sm text-slate-200 leading-relaxed">
//                   Every applicant's technical narrative and story hooks are curated to compete with global top-tier candidates.
//                 </p>
//                 <div className="pt-4 grid grid-cols-2 gap-4 border-t border-white/20">
//                   <div>
//                     <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">$40k+</span>
//                     <span className="text-xs text-slate-300 font-medium">Top Fellowships Achieved</span>
//                   </div>
//                   <div>
//                     <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">100%</span>
//                     <span className="text-xs text-slate-300 font-medium">Verified Results Listed</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Right Column: Case Ledger Records Grid with Names Revealed */}
//             <div className="lg:col-span-7 flex flex-col justify-between gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
//               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1 px-1 sticky top-0 bg-gradient-to-b from-white to-transparent py-1 z-10">
//                 Live Cohort Admits & Merit Grants
//               </span>
              
//               <div className="space-y-4 flex-1">
//                 {cohortPlacements.map((cohort) => (
//                   <div
//                     key={cohort.id}
//                     onMouseEnter={() => setHoveredCard(cohort.id)}
//                     onMouseLeave={() => setHoveredCard(null)}
//                     className={`bg-white/90 backdrop-blur-sm border rounded-2xl p-5 transition-all duration-300 relative ${
//                       hoveredCard === cohort.id 
//                         ? 'border-[#3B4CCA] shadow-xl translate-x-1.5 bg-white' 
//                         : 'border-blue-100 shadow-sm'
//                     }`}
//                   >
//                     <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-2 flex-wrap">
//                           <span className="font-black text-gray-900 bg-blue-50 px-2 py-0.5 rounded-md text-xs border border-blue-100">
//                             {cohort.student}
//                           </span>
//                           <h4 className="text-base font-bold text-gray-800">{cohort.university}</h4>
//                           <span className="px-2 py-0.5 rounded-md bg-indigo-50/50 text-[9px] font-bold text-[#6A0DAD] uppercase tracking-wider border border-indigo-100">
//                             {cohort.tier}
//                           </span>
//                         </div>
//                         <p className="text-xs font-medium text-gray-500 mt-2">
//                           <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Additional Strategic Admits:</span> <br/>
//                           <span className="text-gray-700 italic">{cohort.otherAdmits}</span>
//                         </p>
//                       </div>
//                       <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-900 self-stretch sm:self-auto flex items-center justify-center text-center sm:min-w-[160px]">
//                         {cohort.funding}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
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

export default function PlacementGrid() {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Verified Uni Discovery Master's & Advanced Degree admissions results ledger
  const cohortPlacements = [
    {
      id: 1,
      student: "Isheeta",
      university: "UCLA / Duke / Northwestern",
      program: "Master of Laws (LLM) Track",
      funding: "🏆 $40k Dean's Fellowship & $30k Grants",
      tier: "Top Law Track",
      otherAdmits: "UC Berkeley, NYU, Georgetown ($25k), Durham (£10k Merit Award), Bristol"
    },
    {
      id: 2,
      student: "Meher Sachdev",
      university: "UC Berkeley & Cornell University",
      program: "Master of Laws (LLM) Track",
      funding: "✨ Elite Ivy & UC Berkeley Admit",
      tier: "Elite Law Track",
      otherAdmits: "University of Southern California ($40k Merit Scholarship), Northwestern University"
    },
    {
      id: 3,
      student: "Suhana",
      university: "Northwestern University",
      program: "M.S. in Psychology",
      funding: "🎓 Top-Tier Research Admit",
      tier: "Elite US Private",
      otherAdmits: "Columbia University (SPS), University College London (UCL), King's College London, Boston University"
    },
    {
      id: 4,
      student: "Aanvi Gupta",
      university: "London School of Economics (LSE)",
      program: "Advanced Master's Track",
      funding: "🇬🇧 Triple-Crown Global Selection",
      tier: "UK Top 3 Target",
      otherAdmits: "Imperial College London, Northwestern University"
    },
    {
      id: 5,
      student: "Jaskirat",
      university: "London School of Economics (LSE)",
      program: "Master of Business Administration",
      funding: "🇪🇺 Top Euro & UK Placements",
      tier: "Elite Executive Track",
      otherAdmits: "ESSEC Business School, ESCP, ESADE Business School"
    },
    {
      id: 6,
      student: "Sidhant Garg",
      university: "Royal College of Art (RCA)",
      program: "Master of Design (Interior Design)",
      funding: "🎨 World #1 Art & Design Institute",
      tier: "Creative Tier-1",
      otherAdmits: "Glasgow School of Art (GSA)"
    },
    {
      id: 7,
      student: "Ashvika",
      university: "University College London (UCL)",
      program: "Master's Global Track",
      funding: "🇬🇧 Russell Group Selection",
      tier: "UK Elite Track",
      otherAdmits: "King's College London, Northeastern University, University of Manchester"
    },
    {
      id: 8,
      student: "Shivaditya",
      university: "Imperial College London",
      program: "Master's Corporate Track",
      funding: "🦁 Global Top 10 Target",
      tier: "UK Ivy Equivalent",
      otherAdmits: "London School of Economics (LSE)"
    },
    {
      id: 9,
      student: "Tarun",
      university: "Georgetown University",
      program: "Master of Business Administration",
      funding: "🇺🇸 Premium US Business Track",
      tier: "Elite US Private",
      otherAdmits: "University of Texas at Dallas (UTD)"
    },
    {
      id: 10,
      student: "Shraddha",
      university: "ESADE Business School",
      program: "Master's Strategy Track",
      funding: "🌟 Elite European Placement",
      tier: "European Tier-1",
      otherAdmits: "EADA Business School"
    },
    {
      id: 11,
      student: "Hetvi",
      university: "New York Institute of Technology",
      program: "Master's Corporate Track",
      funding: "🗽 Global Hub Placement",
      tier: "US Dynamic Track",
      otherAdmits: "University of Leeds (UK)"
    },
    {
      id: 12,
      student: "Loshinee",
      university: "University of Bath",
      program: "Master's Management Track",
      funding: "🇬🇧 Top 10 UK Selection",
      tier: "UK Elite Track",
      otherAdmits: "Cranfield University"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-white via-blue-50 to-blue-100 py-24 border-t border-blue-200/40">
      <section className="text-gray-600 body-font">
        <div className="container mx-auto px-5 max-w-6xl">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="mx-auto w-fit rounded-4xl bg-white/80 px-4 py-1 font-extrabold backdrop-blur-md shadow-sm border border-blue-300 text-xs tracking-wider text-blue-800 uppercase mb-3">
              Proven Ledger
            </div>
            <h2 className="sm:text-5xl text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD]">Success Ledger</span>
            </h2>
            <p className="text-base leading-relaxed mx-auto lg:w-2/3 text-gray-600">
              We translate ambitious student profiles into secure acceptances at the world's most elite Ivy League, UK, and European institutions.
            </p>
          </div>

          {/* Split Screen Layout: Campaign Board + Live Results Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Premium Visual Core showcasing real numbers */}
            <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl min-h-[500px] flex flex-col justify-end p-8 group">
              <img 
                src="https://images.collegexpress.com/blog/benefits-drawbacks-attending-ivy-league-college.jpg" 
                alt="Students walking through top global research university campus grounds" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              
              <div className="relative z-10 text-white space-y-4">
                <div className="bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-lg text-xs font-bold tracking-widest uppercase border border-white/20">
                  Admissions Record
                </div>
                <h3 className="text-3xl font-bold tracking-tight text-white leading-tight">
                  High-Impact Application Engineering
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Every applicant's technical narrative and story hooks are curated to compete with global top-tier candidates.
                </p>
                <div className="pt-4 grid grid-cols-2 gap-4 border-t border-white/20">
                  <div>
                    <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">$40k+</span>
                    <span className="text-xs text-slate-300 font-medium">Top Fellowships Achieved</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-100">100%</span>
                    <span className="text-xs text-slate-300 font-medium">Verified Results Listed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Case Ledger Records Grid with Names Revealed */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4 max-h-[650px] overflow-y-auto pr-2 custom-scrollbar">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1 px-1 sticky top-0 bg-gradient-to-b from-white via-white/90 to-transparent py-2 z-10">
                Live Cohort Admits & Merit Grants
              </span>
              
              <div className="space-y-4 flex-1">
                {cohortPlacements.map((cohort) => (
                  <div
                    key={cohort.id}
                    onMouseEnter={() => setHoveredCard(cohort.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`bg-white/90 backdrop-blur-sm border rounded-2xl p-5 transition-all duration-300 relative ${
                      hoveredCard === cohort.id 
                        ? 'border-[#3B4CCA] shadow-xl translate-x-1.5 bg-white' 
                        : 'border-blue-100 shadow-sm'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-gray-900 bg-blue-50 px-2 py-0.5 rounded-md text-xs border border-blue-100 whitespace-nowrap">
                            {cohort.student}
                          </span>
                          <h4 className="text-sm font-bold text-gray-800">{cohort.university}</h4>
                          <span className="px-2 py-0.5 rounded-md bg-indigo-50/50 text-[9px] font-bold text-[#6A0DAD] uppercase tracking-wider border border-indigo-100 whitespace-nowrap">
                            {cohort.tier}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-gray-600 mt-1.5">
                          {cohort.program}
                        </p>
                        <p className="text-xs font-medium text-gray-500 mt-2">
                          <span className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Additional Strategic Admits:</span> <br/>
                          <span className="text-gray-700 italic">{cohort.otherAdmits}</span>
                        </p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/80 px-4 py-2.5 rounded-xl text-xs font-bold text-gray-900 self-stretch sm:self-auto flex items-center justify-center text-center sm:min-w-[180px] lg:min-w-[160px]">
                        {cohort.funding}
                      </div>
                    </div>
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
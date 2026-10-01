// import React from 'react'
// import './patnership.css'

// export default function Coreteam() {
//   return (
//     <div>
//         <section class="text-gray-600 body-font bg-white ">
//             <h1 class="text-4xl font-bold  text-center ">Meet Our <span  className='animated-gradient-text'>Core Team</span></h1>
//             <p class="text-center text-gray-600 mt-4">We are a team of passionate individuals dedicated to empowering students through personalized guidance and mentorship.</p>
//   <div class="container px-5 py-24 mx-auto">
//     <div class="flex flex-wrap -m-4">
//       <div class="p-4 md:w-1/4">
//         <div class="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
//           <img class="h-auto max-h-64 w-full object-contain object-center " src="/images/headshot.jpg" alt="blog"/>
//           <div class="p-6">
//             <h2 class="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">Ananya Sachdev</h2>
//             <h1 class="title-font text-lg font-medium text-gray-900 mb-3">Founder</h1>
//             <p class="leading-relaxed mb-3">Ex-Rakuten, Japan, Founder, Mabrij Sports Columbia University, (Masters) SRCC (Economics), TEDx Speaker</p>
        
//           </div>
//         </div>
//       </div>
//       <div class="p-4 md:w-1/4">
//         <div class="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
//           <img class="h-auto max-h-64 w-full object-contain object-center rounded-xl" src="/images/Ishita.png" alt="blog"/>
//           <div class="p-6">
//             <h2 class="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">Ishita</h2>
//             <h1 class="title-font text-lg font-medium text-gray-900 mb-3">Core Counsellor</h1>
//             <p class="leading-relaxed mb-3">7 years of experience, UK, US, EU expert for end to end applications</p>
         
//           </div>
//         </div>
//       </div>
//       <div class="p-4 md:w-1/4">
//         <div class="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
//           <img class="h-auto max-h-64 w-full object-contain object-center rounded-xl" src="/images/gautam.png" alt="blog"/>
//           <div class="p-6">
//             <h2 class="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">Gautam</h2>
//             <h1 class="title-font text-lg font-medium text-gray-900 mb-3">Higher Education Consultant</h1>
//             <p class="leading-relaxed mb-3">Previous exp: AddedEducation Former: SportsKeeda, Deakin University, Formula1</p>
         
//           </div>
//         </div>
//       </div>
//       <div class="p-4 md:w-1/4">
//         <div class="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
//           <img class="h-auto max-h-64 w-full object-contain object-center rounded-xl" src="/images/spencer.png" alt="blog"/>
//           <div class="p-6">
//             <h2 class="tracking-widest text-xs title-font font-medium text-gray-400 mb-1">Spencer</h2>
//             <h1 class="title-font text-lg font-medium text-gray-900 mb-3">General Counselling</h1>
//             <p class="leading-relaxed mb-3">10+ years of counselling, guidance, proofreading Former columbia University. Ivy league specialist.</p>
            
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// </section>
//     </div>
//   )
// }


// import React from 'react'
// import './patnership.css'

// export default function Coreteam() {
//   const team = [
//     {
//       name: "Ananya Sachdev",
//       role: "Founder",
//       image: "/images/headshot.jpg",
//       bio: "Columbia University (Masters), SRCC (Economics), TEDx Speaker. Ex-Rakuten, Japan."
//     },
//     {
//       name: "Ishita",
//       role: "Core Counsellor",
//       image: "/images/Ishita.png",
//       bio: "7+ years experience. Expert in UK, US, and EU end-to-end applications."
//     },
//     // {
//     //   name: "Gautam",
//     //   role: "Higher Education Professional",
//     //   image: "/images/gautam.png",
//     //   bio: "Ex-AddedEducation, SportsKeeda, Deakin University, and Formula 1."
//     // },
//     {
//       name: "Spencer",
//       role: "Ivy League Specialist",
//       image: "/images/spencer.png",
//       bio: "10+ years of guidance. Former Columbia University. Expert proofreader."
//     }
//   ];

//   return (
//     <section className="text-gray-600 body-font bg-white py-24">
//       <div className="container px-5 mx-auto">
        
//         {/* Section Header */}
//         <div className="text-center mb-20">
//           <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
//             Meet Our <span className="animated-gradient-text">Core Team</span>
//           </h1>
//           <div className="w-24 h-1.5 mx-auto bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] rounded-full mb-6"></div>
//           <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
//             A collective of Ivy League alumni and industry veterans dedicated to bridging the gap between ambition and global acceptance.
//           </p>
//         </div>

//         {/* Team Grid */}
//         <div className="flex flex-wrap -m-4">
//           {team.map((member, index) => (
//             <div key={index} className="p-4 md:w-1/4 sm:w-1/2 w-full">
//               <div className="h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
                
//                 {/* Image Container */}
//                 <div className="relative overflow-hidden bg-gray-100 aspect-square">
//                   <img 
//                     className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" 
//                     src={member.image} 
//                     alt={member.name}
//                   />
//                   {/* Subtle Overlay on Hover */}
//                   <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-6">
//                   <h2 className="text-[#6A0DAD] text-xs font-bold tracking-widest uppercase mb-1">
//                     {member.role}
//                   </h2>
//                   <h1 className="title-font text-xl font-bold text-gray-900 mb-3 group-hover:text-[#3B4CCA] transition-colors">
//                     {member.name}
//                   </h1>
//                   <p className="leading-relaxed text-sm text-gray-600">
//                     {member.bio}
//                   </p>
//                 </div>

//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }

import React from 'react'
import './patnership.css'

export default function Coreteam() {
  const team = [
    {
      name: "Ananya Sachdev",
      role: "Founder",
      image: "/images/headshot.jpg",
      bio: "Columbia University (Masters), SRCC (Economics), TEDx Speaker. Ex-Rakuten, Japan."
    },
    {
      name: "Ishita",
      role: "Core Counsellor",
      image: "/images/Ishita.png",
      bio: "7+ years experience. Expert in UK, US, and EU end-to-end applications."
    },
    {
      name: "Spencer",
      role: "Ivy League Specialist",
      image: "/images/spencer.png",
      bio: "10+ years of guidance. Former Columbia University. Expert proofreader."
    }
  ];

  return (
    <section className="text-gray-600 body-font bg-white py-24">
      <div className="container px-5 mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Meet Our <span className="animated-gradient-text">Core Team</span>
          </h2>
          <div className="w-24 h-1.5 mx-auto bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] rounded-full mb-6"></div>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A collective of Ivy League alumni and industry veterans dedicated to bridging the gap between ambition and global acceptance.
          </p>
        </div>

        {/* Team Grid - added 'justify-center' to center the 3 items */}
        <div className="flex flex-wrap justify-center -m-4">
          {team.map((member, index) => (
            <div key={index} className="p-4 md:w-1/4 sm:w-1/2 w-full">
              <div className="h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
                
                {/* Image Container */}
                <div className="relative overflow-hidden bg-gray-100 aspect-square">
                  <img 
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" 
                    src={member.image} 
                    alt={member.name}
                  />
                  {/* Subtle Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="block text-[#6A0DAD] text-xs font-bold tracking-widest uppercase mb-1">
                    {member.role}
                  </span>
                  <h3 className="title-font text-xl font-bold text-gray-900 mb-3 group-hover:text-[#3B4CCA] transition-colors">
                    {member.name}
                  </h3>
                  <p className="leading-relaxed text-sm text-gray-600">
                    {member.bio}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
// "use client"
// import React from 'react'

// export default function AdmitsSection() {
//   const categories = [
//     {
//       title: "Humanities",
//       universities: [
//         { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
//         { name: "University of Warwick", logoUrl: "/images/collegelogo/warwick.png" },
//         { name: "Durham University", logoUrl: "/images/collegelogo/durham.png" },
//         { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
//         { name: "University of St Andrews", logoUrl: "/images/collegelogo/standrews.png" },
//         { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" }
//       ]
//     },
//     {
//       title: "Business / Accounting",
//       universities: [
//         { name: "The University of Edinburgh", logoUrl: "/images/collegelogo/edinburgh.png" },
//         { name: "Regent University", logoUrl: "/images/collegelogo/regent.png" },
//         { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
//         { name: "Bayes Business School", logoUrl: "/images/collegelogo/bayes.png" }
//       ]
//     },
//     {
//       title: "STEM",
//       universities: [
//         { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
//         { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
//         { name: "University of Bath", logoUrl: "/images/collegelogo/bath.png" },
//         { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
//         { name: "University of Bristol", logoUrl: "/images/collegelogo/bristol.png" }
//       ]
//     },
//     {
//       title: "Medicine MBBS",
//       universities: [
//         { name: "Queen Mary University of London", logoUrl: "/images/collegelogo/queenmary.png" },
//         { name: "University of Hertfordshire", logoUrl: "/images/collegelogo/hertfordshire.png" },
//         { name: "University of Central Lancashire", logoUrl: "/images/collegelogo/uclan.png" },
//         { name: "Brunel University London", logoUrl: "/images/collegelogo/brunel.png" },
//         { name: "University of Galway", logoUrl: "/images/collegelogo/galway.png" },
//         { name: "St. Mary's University", logoUrl: "/images/collegelogo/stmarys.png" },
//         { name: "The University of Buckingham", logoUrl: "/images/collegelogo/buckingham.png" }
//       ]
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-gray-50 py-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <span className="text-xs font-bold text-orange-600 uppercase tracking-[0.3em] bg-orange-50 px-4 py-1.5 rounded-full border border-orange-200">
//             Success Showcase
//           </span>
//           <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
//             UK & Europe College Admits <span className="text-[#3B4CCA]">Fall 2026</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] mx-auto mt-4 rounded-full" />
//         </div>

//         {/* 2-Column Responsive Layout for Categories */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {categories.map((category, index) => (
//             <div 
//               key={index} 
//               className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100/80 flex flex-col"
//             >
//               {/* Stream Title Badge (Matches your yellow/orange tags) */}
//               <div className="mb-8 self-start">
//                 <span className="text-sm font-black text-black uppercase tracking-wider bg-[#FFB800] px-5 py-2 rounded-lg shadow-sm">
//                   {category.title}
//                 </span>
//               </div>

//               {/* Dynamic Grid Layout for University Logos */}
//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 items-center justify-items-center my-auto">
//                 {category.universities.map((uni, uniIndex) => (
//                   <div 
//                     key={uniIndex} 
//                     className="w-full flex items-center justify-center p-3 h-20 group"
//                   >
//                     <img
//                       src={uni.logoUrl}
//                       alt={uni.name}
//                       title={uni.name}
//                       className="max-h-full max-w-full object-contain filter transition-all duration-300 group-hover:scale-105"
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Branding Footer */}
//         <div className="mt-16 flex justify-center items-center opacity-60">
//           <span className="text-xs font-semibold tracking-widest uppercase text-gray-400 mr-2">Powered by</span>
//           <span className="font-bold text-sm text-gray-700">Uni Discovery</span>
//         </div>

//       </div>
//     </div>
//   )
// }


// "use client"
// import React from 'react'

// export default function AdmitsSection() {
  // const categories = [
  //   {
  //     title: "Humanities",
  //     universities: [
  //       { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
  //       { name: "University of Warwick", logoUrl: "/images/collegelogo/warwick.png" },
  //       { name: "Durham University", logoUrl: "/images/collegelogo/durham.png" },
  //       { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
  //       { name: "University of St Andrews", logoUrl: "/images/collegelogo/standrews.png" },
  //       { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" }
  //     ]
  //   },
  //   {
  //     title: "Business / Accounting",
  //     universities: [
  //       { name: "The University of Edinburgh", logoUrl: "/images/collegelogo/edinburgh.png" },
  //       { name: "Regent University", logoUrl: "/images/collegelogo/regent.png" },
  //       { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
  //       { name: "Bayes Business School", logoUrl: "/images/collegelogo/bayes.png" }
  //     ]
  //   },
  //   {
  //     title: "STEM",
  //     universities: [
  //       { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
  //       { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
  //       { name: "University of Bath", logoUrl: "/images/collegelogo/bath.png" },
  //       { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
  //       { name: "University of Bristol", logoUrl: "/images/collegelogo/bristol.png" }
  //     ]
  //   },
  //   {
  //     title: "Medicine MBBS",
  //     universities: [
  //       { name: "Queen Mary University of London", logoUrl: "/images/collegelogo/queenmary.png" },
  //       { name: "University of Hertfordshire", logoUrl: "/images/collegelogo/hertfordshire.png" },
  //       { name: "University of Central Lancashire", logoUrl: "/images/collegelogo/uclan.png" },
  //       { name: "Brunel University London", logoUrl: "/images/collegelogo/brunel.png" },
  //       { name: "University of Galway", logoUrl: "/images/collegelogo/galway.png" },
  //       { name: "St. Mary's University", logoUrl: "/images/collegelogo/stmarys.png" },
  //       { name: "The University of Buckingham", logoUrl: "/images/collegelogo/buckingham.png" }
  //     ]
  //   }
  // ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-gray-50 py-20 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           <span className="text-xs font-bold text-orange-600 uppercase tracking-[0.3em] bg-orange-50 px-4 py-1.5 rounded-full border border-orange-200">
//             Success Showcase
//           </span>
//           <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
//             UK & Europe College Admits <span className="text-[#3B4CCA]">Fall 2026</span>
//           </h2>
//           <div className="w-24 h-1 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] mx-auto mt-4 rounded-full" />
//         </div>

//         {/* 2-Column Responsive Layout for Categories */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {categories.map((category, index) => (
//             <div 
//               key={index} 
//               className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100/80 flex flex-col"
//             >
//               {/* Stream Title Badge */}
//               <div className="mb-10 self-start">
//                 <span className="text-sm font-black text-black uppercase tracking-wider bg-[#FFB800] px-5 py-2 rounded-lg shadow-sm">
//                   {category.title}
//                 </span>
//               </div>

//               {/* Dynamic Grid Layout for University Cards (Logo + Name) */}
//               <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 items-start justify-items-center my-auto">
//                 {category.universities.map((uni, uniIndex) => (
//                   <div 
//                     key={uniIndex} 
//                     className="w-full flex flex-col items-center text-center group gap-3"
//                   >
//                     {/* Logo Wrapper Container */}
//                     <div className="w-full h-16 flex items-center justify-center p-1">
//                       <img
//                         src={uni.logoUrl}
//                         alt={uni.name}
//                         className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
//                       />
//                     </div>
                    
//                     {/* University Name Text */}
//                     <span className="text-xs font-medium text-gray-500 line-clamp-2 max-w-[140px] transition-colors duration-300 group-hover:text-gray-900">
//                       {uni.name}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Branding Footer */}
//         <div className="mt-16 flex justify-center items-center opacity-60">
//           <span className="text-xs font-semibold tracking-widest uppercase text-gray-400 mr-2">Powered by</span>
//           <span className="font-bold text-sm text-gray-700">Uni Discovery</span>
//         </div>

//       </div>
//     </div>
//   )
// }


"use client"
import React from 'react'
import Nav from '../component/nav'
import Footer from '../component/footer'


export default function AdmitsSection() {
 const categories = [
    {
      title: "Humanities",
      universities: [
        { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
        { name: "University of Warwick", logoUrl: "/images/collegelogo/warwick.png" },
        { name: "Durham University", logoUrl: "/images/collegelogo/durham.png" },
        { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
        { name: "University of St Andrews", logoUrl: "/images/collegelogo/standrews.png" },
        { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" }
      ]
    },
    {
      title: "Business / Accounting",
      universities: [
        { name: "The University of Edinburgh", logoUrl: "/images/collegelogo/edinburgh.png" },
        { name: "Regent University", logoUrl: "/images/collegelogo/regent.png" },
        { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
        { name: "Bayes Business School", logoUrl: "/images/collegelogo/bayes.png" }
      ]
    },
    {
      title: "STEM",
      universities: [
        { name: "King's College London", logoUrl: "/images/collegelogo/kcl.png" },
        { name: "UCL", logoUrl: "/images/collegelogo/ucl.png" },
        { name: "University of Bath", logoUrl: "/images/collegelogo/bath.png" },
        { name: "University of Manchester", logoUrl: "/images/collegelogo/manchester.png" },
        { name: "University of Bristol", logoUrl: "/images/collegelogo/bristol.png" }
      ]
    },
    {
      title: "Medicine MBBS",
      universities: [
        { name: "Queen Mary University of London", logoUrl: "/images/collegelogo/queenmary.png" },
        { name: "University of Hertfordshire", logoUrl: "/images/collegelogo/hertfordshire.png" },
        { name: "University of Central Lancashire", logoUrl: "/images/collegelogo/uclan.png" },
        { name: "Brunel University London", logoUrl: "/images/collegelogo/brunel.png" },
        { name: "University of Galway", logoUrl: "/images/collegelogo/galway.png" },
        { name: "St. Mary's University", logoUrl: "/images/collegelogo/stmarys.png" },
        { name: "The University of Buckingham", logoUrl: "/images/collegelogo/buckingham.png" }
      ]
    }
  ];


  // Carousel Row 1 (Slides Left - 10 images)
  const row1Cards = [
    { id: 1, imgUrl: "/images/admits/1.png" },
    { id: 2, imgUrl: "/images/admits/2.png" },
    
    { id: 4, imgUrl: "/images/admits/4.png" },
    { id: 5, imgUrl: "/images/admits/33.png" },
    { id: 6, imgUrl: "/images/admits/6.png" },
    { id: 7, imgUrl: "/images/admits/7.png" },
    { id: 8, imgUrl: "/images/admits/8.png" },
    { id: 9, imgUrl: "/images/admits/9.png" },
    { id: 10, imgUrl: "/images/admits/10.png" },
  ];

  // Carousel Row 2 (Slides Right - 10 images)
  const row2Cards = [
    { id: 11, imgUrl: "/images/admits/11.png" },
    { id: 12, imgUrl: "/images/admits/12.png" },
    { id: 13, imgUrl: "/images/admits/13.png" },
    { id: 14, imgUrl: "/images/admits/14.png" },
     { id: 17, imgUrl: "/images/admits/22.png" },
    { id: 15, imgUrl: "/images/admits/15.png" },
        { id: 3, imgUrl: "/images/admits/23.png" },

    { id: 16, imgUrl: "/images/admits/16.png" },
    // { id: 17, imgUrl: "/images/admits/17.png" },
    // { id: 18, imgUrl: "/images/admits/18.png" },
    // { id: 20, imgUrl: "/images/admits/20.png" },
  ];
  // Carousel Row 1 (Slides Left - 10 images)
  const row3Cards = [
    { id: 1, imgUrl: "/images/admits/21.png" },
   
    { id: 4, imgUrl: "/images/admits/24.png" },
    // { id: 5, imgUrl: "/images/admits/25.png" },
    // { id: 6, imgUrl: "/images/admits/26.png" },
    { id: 7, imgUrl: "/images/admits/27.png" },
    { id: 8, imgUrl: "/images/admits/28.png" },
    { id: 5, imgUrl: "/images/admits/5.png" },
    { id: 9, imgUrl: "/images/admits/29.png" },
        { id: 19, imgUrl: "/images/admits/19.png" },

    { id: 10, imgUrl: "/images/admits/30.png" },
  ];

  // Carousel Row 2 (Slides Right - 10 images)
  const row4Cards = [
    { id: 11, imgUrl: "/images/admits/31.png" },
    { id: 12, imgUrl: "/images/admits/32.png" },
    { id: 13, imgUrl: "/images/admits/3.png" },
    { id: 14, imgUrl: "/images/admits/34.png" },
    { id: 15, imgUrl: "/images/admits/35.png" },
    // { id: 16, imgUrl: "/images/admits/36.png" },
    // { id: 17, imgUrl: "/images/admits/37.png" },
    // { id: 18, imgUrl: "/images/admits/38.png" },
    { id: 19, imgUrl: "/images/admits/39.png" },
    { id: 20, imgUrl: "/images/admits/40.png" },
  ];

  return (

    <>
    <Nav/>

   
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      
      {/* 1. INJECTED CSS ANIMATION KEYFRAMES */}
      <style jsx global>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-scroll-left {
          animation: marqueeLeft 40s linear infinite;
        }
        .animate-scroll-right {
          animation: marqueeRight 40s linear infinite;
        }
      `}</style>


         {/* Infinite Scrolling Showcases */}
      <div className="w-full overflow-hidden py-10 bg-gray-50/50 border-y border-gray-100 space-y-8">
        <div className="text-center mb-4 max-w-7xl mx-auto px-4">
          <h3 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Our Class of 2026 Profiles</h3>
          <p className="text-sm text-gray-500 mt-1">Real admits, life-changing offers</p>
        </div>

        {/* ROW 1: SLIDING LEFT */}
        <div className="relative w-full flex overflow-x-hidden group">
          {/* Replaced the arbitrary tailwind class with our injected '.animate-scroll-left' */}
          <div className="animate-scroll-left flex whitespace-nowrap gap-6 shrink-0 group-hover:[animation-play-state:paused]">
            {[...row1Cards, ...row1Cards].map((card, i) => (
              <div 
                key={`r1-${card.id}-${i}`} 
                className="w-[260px] sm:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white shrink-0"
              >
                <img src={card.imgUrl} alt="Uni Discovery Admit" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: SLIDING RIGHT */}
        <div className="relative w-full flex overflow-x-hidden group">
          {/* Replaced the arbitrary tailwind class with our injected '.animate-scroll-right' */}
          <div className="animate-scroll-right flex whitespace-nowrap gap-6 shrink-0 group-hover:[animation-play-state:paused]">
            {[...row2Cards, ...row2Cards].map((card, i) => (
              <div 
                key={`r2-${card.id}-${i}`} 
                className="w-[260px] sm:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white shrink-0"
              >
                <img src={card.imgUrl} alt="Uni Discovery Admit" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          {/* <span className="text-xs font-bold text-orange-600 uppercase tracking-[0.3em] bg-orange-50 px-4 py-1.5 rounded-full border border-orange-200">
            Success Showcase
          </span> */}
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            UK & Europe College Admits <span className="text-[#3B4CCA]">Fall 2026</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] mx-auto mt-4 rounded-full" />
        </div>

        {/* 2-Column Responsive Layout for Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100/80 flex flex-col"
            >
              <div className="mb-10 self-start">
                <span className="text-sm font-black text-black uppercase tracking-wider bg-[#FFB800] px-5 py-2 rounded-lg shadow-sm">
                  {category.title}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 items-start justify-items-center my-auto">
                {category.universities.map((uni, uniIndex) => (
                  <div key={uniIndex} className="w-full flex flex-col items-center text-center group gap-3">
                    <div className="w-full h-16 flex items-center justify-center p-1">
                      <img
                        src={uni.logoUrl}
                        alt={uni.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-500 line-clamp-2 max-w-[140px] transition-colors duration-300 group-hover:text-gray-900">
                      {uni.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

     {/* Infinite Scrolling Showcases */}
      <div className="w-full overflow-hidden py-10 bg-gray-50/50 border-y border-gray-100 space-y-8">
        <div className="text-center mb-4 max-w-7xl mx-auto px-4">
          <h3 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Our Class of 2026 Profiles</h3>
          <p className="text-sm text-gray-500 mt-1">Real admits, life-changing offers</p>
        </div>

        {/* ROW 1: SLIDING LEFT */}
        <div className="relative w-full flex overflow-x-hidden group">
          {/* Replaced the arbitrary tailwind class with our injected '.animate-scroll-left' */}
          <div className="animate-scroll-left flex whitespace-nowrap gap-6 shrink-0 group-hover:[animation-play-state:paused]">
            {[...row3Cards, ...row3Cards].map((card, i) => (
              <div 
                key={`r1-${card.id}-${i}`} 
                className="w-[260px] sm:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white shrink-0"
              >
                <img src={card.imgUrl} alt="Uni Discovery Admit" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: SLIDING RIGHT */}
        <div className="relative w-full flex overflow-x-hidden group">
          {/* Replaced the arbitrary tailwind class with our injected '.animate-scroll-right' */}
          <div className="animate-scroll-right flex whitespace-nowrap gap-6 shrink-0 group-hover:[animation-play-state:paused]">
            {[...row4Cards, ...row4Cards].map((card, i) => (
              <div 
                key={`r2-${card.id}-${i}`} 
                className="w-[260px] sm:w-[300px] aspect-[4/5] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white shrink-0"
              >
                <img src={card.imgUrl} alt="Uni Discovery Admit" className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

  
    </div>
    <Footer/>
     </>
  )
}
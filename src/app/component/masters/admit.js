"use client"
import React from 'react'
// import Nav from '../component/nav'
// import Footer from '../component/footer'

export default function AdmitsSection() {

  // Carousel Row 1 (Slides Left - 8 images)
  const row1Cards = [
     
     
     { id: 7, imgUrl: "/images/pg_admits/42.png" }, 
    { id: 1, imgUrl: "/images/pg_admits/17.png" },
    { id: 9, imgUrl: "/images/pg_admits/44.png" },
    { id:11, imgUrl: "/images/pg_admits/47.png" },
     { id: 6, imgUrl: "/images/pg_admits/36.png" },
    { id: 2, imgUrl: "/images/pg_admits/18.png" },
    { id: 3, imgUrl: "/images/pg_admits/20.png" },
    { id: 5, imgUrl: "/images/pg_admits/26.png" },
    { id: 8, imgUrl: "/images/pg_admits/43.png" },
    { id: 4, imgUrl: "/images/pg_admits/25.png" },

    { id: 10, imgUrl: "/images/pg_admits/46.png" },
    { id: 7, imgUrl: "/images/pg_admits/37.png" },
    
   
     // Fixed duplicated ID 5
    
  ];

  return (
    <>
      {/* <Nav/> */}

      {/* Adjusted wrapper from min-h-screen to h-auto and tightened padding */}
      <div className="h-auto bg-gradient-to-b from-blue-100 via-white to-gray-50 py-6 px-4 sm:px-6 lg:px-8">
        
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

        {/* Infinite Scrolling Showcases with tightened vertical padding */}
        <div className="w-full overflow-hidden py-4 border-y border-gray-100">
          <div className="text-center mb-6 max-w-7xl mx-auto px-4">
            <h3 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">Our Class of 2026 Profiles</h3>
            <p className="text-sm text-gray-500 mt-1">Real admits, life-changing offers</p>
          </div>

          {/* ROW 1: SLIDING LEFT */}
          <div className="relative w-full flex overflow-x-hidden group">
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
        </div> 
      </div> 
    </>
  )
}
// import React from 'react'
// import './patnership.css'

// export default function Founder() {
//   return (
//     <div>
//         <section class="text-gray-600 body-font bg-gradient-to-br from-blue-200 via-white to-blue-100">
//   <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
//     <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
//       <h1 class="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900 ">About the <span class='animated-gradient-text'>
// Founder</span>
//       </h1>
//       <p class="mb-8 leading-relaxed">Ananya Sachdev is a two-time Founder, LinkedIn Influencer, TEDx speaker, former Delhi national player & <span className='font-bold'>SRCC captain</span>  in Basketball. Further, she holds a degree in <span className='font-bold'> Economics from SRCC & a Masters in Management from Columbia University</span>. She has experience working at the back-end of sports,<span className='font-bold'> entertainment & marketing in New York and Tokyo (With leading firm Rakuten)</span>. She has also worked in-partnership with many elite institutes such as IIM Bangalore & help workshops for over 5000+ students/ professionals for resumes, branding & education abroad.</p>
//       {/* <div class="flex justify-center">
//         <button class="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Button</button>
//         <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Button</button>
//       </div> */}
//     </div>
//     <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
//       <img class="object-cover object-center rounded" alt="hero" src="images/Featured.gif" />
//     </div>
//   </div>
// </section>
//     </div>
//   )
// }


import React from 'react'
import './patnership.css'

export default function Founder() {
  return (
    <section className="relative overflow-hidden text-gray-600 body-font bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 blur-3xl opacity-20 pointer-events-none">
        <div className="bg-[#6A0DAD] w-96 h-96 rounded-full"></div>
      </div>

      <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center relative z-10">
        
        {/* Left Side: Founder Details */}
        <div className="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          
          <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-lg">
            Visionary & Mentor
          </div>
          
          <h1 className="title-font sm:text-5xl text-4xl mb-6 font-extrabold text-gray-900 leading-tight">
            Meet the <br />
            <span className="animated-gradient-text">Founder</span>
          </h1>

          <p className="mb-6 text-lg leading-relaxed text-gray-700">
            <span className="font-bold text-gray-900 text-xl">Ananya Sachdev</span> is a two-time Founder, LinkedIn Influencer, and TEDx speaker. A former Delhi national player & <span className="text-[#3B4CCA] font-bold">SRCC captain</span> in Basketball, she brings the same competitive edge to global education.
          </p>

          <p className="mb-8 leading-relaxed text-gray-600">
            Holding a degree in <span className="font-semibold text-gray-900">Economics from SRCC</span> and a <span className="font-semibold text-gray-900">Masters in Management from Columbia University</span>, Ananya has navigated the corporate landscapes of <span className="font-semibold">New York and Tokyo</span> with firms like <span className="text-[#BF0000] font-bold">Rakuten</span>.
          </p>

          {/* Key Achievements Grid */}
          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <div className="border-l-4 border-[#6A0DAD] pl-4">
              <h3 className="font-bold text-gray-900">5000+</h3>
              <p className="text-sm text-gray-500">Students Mentored</p>
            </div>
            <div className="border-l-4 border-[#3B4CCA] pl-4">
              <h3 className="font-bold text-gray-900">Top Tier</h3>
              <p className="text-sm text-gray-500">Ivy League Expert</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <img 
               src="/images/collegelogo/columbia.png" 
               alt="Columbia" 
               className="h-14 opacity-70 grayscale hover:grayscale-0 transition-all"
             />
             <div className="h-8 w-[1px] bg-gray-300"></div>
             <p className="text-sm font-medium text-gray-500">Columbia University Alumna</p>
          </div>
        </div>

        {/* Right Side: Featured GIF/Image */}
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
          <div className="relative group">
            {/* Glossy Frame effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              className="relative object-cover object-center rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]" 
              alt="Ananya Sachdev Featured" 
              src="images/Featured.gif" 
            />
          </div>
        </div>

      </div>
    </section>
  )
}
import React from 'react'
import '../patnership.css'


const glowPulseStyle = {
  animation: 'glowPulse 2.5s ease-in-out infinite',
  '@keyframes glowPulse': {
    '0%, 100%': { boxShadow: '0 0 8px 0 rgba(106, 13, 173, 0.6)' },
    '50%': { boxShadow: '0 0 20px 6px rgba(106, 13, 173, 0.9)' },
  },
};

export default function Hero() {
  return (
    <div>
        {/* <section class="text-gray-600 body-font">
  <div class="container px-5 py-24 mx-auto flex flex-wrap items-center">
    <div class="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">

{/* Career Exploration and Personal Development with Uni Discovery */}

      {/* <h1 class="title-font font-bold sm:text-5xl text-2xl text-gray-900">Career Exploration and Personal Development with Uni Discovery</h1>
      <p class="leading-relaxed mt-4">Embark on a transformative journey of self-discovery and career exploration with Uni Discovery. Our personalised approach extends beyond traditional boundaries, focusing on profile building, college exploration, and the cultivation of intellectual and creative interests.</p>
    </div>
    <div class="lg:w-2/6 md:w-1/2 bg-gray-100 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0">
      <h2 class="text-gray-900 text-lg font-medium title-font mb-5">Request Your Free Consultation</h2>

{/* input for full nme which is mendorty to fill */}

      {/* <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-600 required">Full Name*</label>
        <input type="text" id="full-name" name="full-name" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div> */}

{/* input with email id which is mendorty to fill */}

      {/* <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600 required">Email*</label>
        <input type="email" id="email" name="email" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div> */}

{/* input for phone number which is note mendorty to fill */}

      {/* <div class="relative mb-4">
        <label for="number" class="leading-7 text-sm text-gray-600">Phone Number</label>
        <input type="text" id="number" name="number" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div> */}


{/* input feild sercive dropbox */}
{/* 
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Phone Number</label>
        <input type="email" id="email" name="email" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>

      <button class="text-white bg-indigo-500 border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Button</button>
      <p class="text-xs text-gray-500 mt-3">Literally you probably haven't heard of them jean shorts.</p>
    </div>
  </div>
</section> */} 


<section class="text-gray-100 body-font relative" style={{
  backgroundImage: "url('images/counselling_section/heroimg.png')",
  backgroundSize: "cover",
  backgroundPosition: "center"
}}>
  <div className="absolute inset-0 bg-black/60 z-0"></div>
  {/* <!-- overlay --> */}

  <div class="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
    <div class="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
      <h1 class="title-font font-bold sm:text-5xl text-2xl text-white">Tailored college counseling for your academic success
</h1>
      <p class="leading-relaxed mt-4 text-gray-200">Uni Discovery offers comprehensive college counselling services that transcend traditional approaches, providing unparalleled guidance throughout every stage of your academic journey. From the initial phase of shortlisting suitable colleges to crafting a strategic profile that reflects your unique strengths and aspirations, our expert counsellors are committed to your success.</p>
    </div>

    <div class="lg:w-2/6 md:w-1/2 bg-white bg-opacity-90 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900">
      <h2 class="text-lg font-medium title-font mb-5">Request Your Free Consultation</h2>

      {/* <!-- Full Name --> */}
      <div class="relative mb-4">
        <label for="full-name" class="leading-7 text-sm text-gray-600">Full Name*</label>
        <input type="text" id="full-name" name="full-name" required class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>

      {/* <!-- Email --> */}
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Email*</label>
        <input type="email" id="email" name="email" required class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>

      {/* <!-- Phone Number (optional) --> */}
      <div class="relative mb-4">
        <label for="number" class="leading-7 text-sm text-gray-600">Phone Number</label>
        <input type="text" id="number" name="number" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>

      {/* <!-- Dropdown for Service (fixed the duplicate phone/email issue) --> */}
      <div class="relative mb-4">
        <label for="service" class="leading-7 text-sm text-gray-600">Service Interested In</label>
        <select id="service" name="service" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-2 px-3 leading-8 transition-colors duration-200 ease-in-out">
          <option>College Admissions</option>
          <option>Career Counselling</option>
          <option>Other</option>
        </select>
      </div>

      <button style={glowPulseStyle} class="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Submit</button>
      <p class="text-xs text-gray-500 mt-3">We'll get back to you shortly with more details.</p>
    </div>
  </div>
</section>

    </div>
  )}

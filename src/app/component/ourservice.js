import React from 'react'

export default function Ourservice() {
  return (
    <div>
        <section class="text-gray-600 body-font bg-white" style={{
  backgroundImage: `
    linear-gradient(to right, rgba(229, 231, 235, 0.3) 1px, transparent 2px),
    linear-gradient(to bottom, rgba(229, 231, 235, 0.3) 1px, transparent 2px)
  `,
  backgroundSize: '20px 20px'
}}>
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col">
      <div class="h-1 bg-gray-200 rounded overflow-hidden">
        <div class="w-24 h-full bg-indigo-500"></div>
      </div>
      <div class="flex flex-wrap sm:flex-row flex-col py-6 mb-12">
        <h1 class="sm:w-2/5 text-gray-900 font-bold title-font text-3xl mb-2 sm:mb-0 ">Our Services</h1>
        {/* <p class="sm:w-3/5 leading-relaxed text-base sm:pl-10 pl-0">Street art subway tile salvia four dollar toast bitters selfies quinoa yuccie synth meditation iPhone intelligentsia prism tofu. Viral gochujang bitters dreamcatcher.</p> */}
      </div>
    </div>
    <div class="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
    
      <div class="p-4 md:w-1/3 sm:mb-0 mb-6 ">
      <div className=' bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-2'>
        <div class="rounded-lg h-64 overflow-hidden">
          <img alt="content" class="object-cover object-center h-full w-full" src="/images/profilebuilding.jpg"/>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5">Profile Building</h2>
        <p class="text-base leading-relaxed mt-2 ">Swag shoivdigoitch literally meditation subway tile tumblr cold-pressed. Gastropub street art beard dreamcatcher neutra.</p>
        <a class="text-indigo-500 inline-flex items-center mt-3" href='/profile_building'>Learn More
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>

</div>
      </div>
      <div class="p-4 md:w-1/3 sm:mb-0 mb-6 0">
      <div class='bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-30 p-2'>
        <div class="rounded-lg h-64 overflow-hidden">
          <img alt="content" class="object-cover object-center h-full w-full" src="/images/conselling.jpg"/>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5" >College Counselling</h2>
        <p class="text-base leading-relaxed mt-2">Swag shoivdigoitch literally meditation subway tile tumblr cold-pressed. Gastropub street art beard dreamcatcher neutra.</p>
        <a class="text-indigo-500 inline-flex items-center mt-3" href='/counselling'>Learn More
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
</div>
      </div>
      {/* <div class="p-4 md:w-1/3 sm:mb-0 mb-6">
        <div class="rounded-lg h-64 overflow-hidden">
          <img alt="content" class="object-cover object-center h-full w-full" src="https://dummyimage.com/1205x505"/>
        </div>
        <h2 class="text-xl font-medium title-font text-gray-900 mt-5">The 400 Blows</h2>
        <p class="text-base leading-relaxed mt-2">Swag shoivdigoitch literally meditation subway tile tumblr cold-pressed. Gastropub street art beard dreamcatcher neutra.</p>
        <a class="text-indigo-500 inline-flex items-center mt-3">Learn More
          <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-2" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </a>
      </div> */}
    </div>
  </div>
</section>
    </div>
  )
}

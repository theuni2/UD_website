import React from 'react'
import './patnership.css'

export default function Founder() {
  return (
    <div>
        <section class="text-gray-600 body-font bg-gradient-to-br from-blue-200 via-white to-blue-100">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900 ">About the <span class='animated-gradient-text'>
Founder</span>
      </h1>
      <p class="mb-8 leading-relaxed">Ananya Sachdev is a two-time Founder, LinkedIn Influencer, TEDx speaker, former Delhi national player & <span className='font-bold'>SRCC captain</span>  in Basketball. Further, she holds a degree in <span className='font-bold'> Economics from SRCC & a Masters in Management from Columbia University</span>. She has experience working at the back-end of sports,<span className='font-bold'> entertainment & marketing in New York and Tokyo (With leading firm Rakuten)</span>. She has also worked in-partnership with many elite institutes such as IIM Bangalore & help workshops for over 5000+ students/ professionals for resumes, branding & education abroad.</p>
      {/* <div class="flex justify-center">
        <button class="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Button</button>
        <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Button</button>
      </div> */}
    </div>
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      <img class="object-cover object-center rounded" alt="hero" src="images/Featured.gif" />
    </div>
  </div>
</section>
    </div>
  )
}

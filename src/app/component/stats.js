import React from 'react'

export default function Stats() {
  return (
    <div>
        <section class="text-gray-600 body-font bg-white">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-wrap -m-4 text-center border-1 border-gradient-to-r from-blue-300 to-blue-200 rounded-lg shadow-lg">
      <div class="p-4 my-3 sm:w-1/3 w-1/2 border-r-2 border-r-gray-400">
  <img src='/images/membericon.png' alt="member icon" className='h-10 w-10 mx-auto mb-2'/>
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-900">6000+</h2>
        <p class="leading-relaxed font-bold">Community Members
Internationally</p>
      </div>
      <div class="p-4 sm:w-1/3 w-1/2 border-r-2 border-r-gray-400 my-3">
        <img src='/images/professoricon.png' alt="member icon" className='h-10 w-10 mx-auto mb-2'/>

        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-900">20+</h2>
        <p class="leading-relaxed font-bold">Professors/ thought Leaders from Ivy League Institutions</p>
      </div>
      <div class="p-4 sm:w-1/3 w-1/2 my-3">
              <img src='/images/workshop.png' alt="member icon" className='h-10 w-10 mx-auto mb-2'/>

        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-900">100s</h2>
        <p class="leading-relaxed font-bold">
Of Workshops Online/ Offline on Different Career Themes & Models
</p>
      </div>
    
    </div>
  </div>
</section>
    </div>
  )
}

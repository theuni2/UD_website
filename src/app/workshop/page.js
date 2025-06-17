import React from 'react'
import Nav from '../component/nav'
import Footer from '../component/footer'

export default function Page() {
  return (
<div>
  <Nav/>
  <section class="text-gray-600 body-font bg-white">
    <div class="container px-5 py-24 mx-auto flex flex-wrap">
      
      <div class="flex w-full mb-20 flex-wrap">
    <h1 class="sm:text-3xl text-2xl font-medium title-font text-gray-900 lg:w-1/3 lg:mb-0 mb-4">
  Hands-On Skill Building Workshop
</h1>
<p class="lg:pl-6 lg:w-2/3 mx-auto leading-relaxed text-base">
  Dive into a dynamic, hands-on workshop designed to spark creativity and sharpen real-world skills. Whether you're a beginner or looking to refine your craft, our sessions combine expert guidance with practical experience to help you grow confidently in your field.
</p>
</div>

      
      <div class="flex flex-wrap md:-m-2 -m-1">
        
      
        <div class="flex flex-wrap w-1/2">
          <div class="md:p-2 p-1 w-1/2 border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w2.png"/>
          </div>
          <div class="md:p-2 p-1 w-1/2 border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w3.png"/>
          </div>
          <div class="md:p-2 p-1 w-full border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w4.png"/>
          </div>
        </div>

        
        <div class="flex flex-wrap w-1/2">
          <div class="md:p-2 p-1 w-full border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w6.png"/>
          </div>
          <div class="md:p-2 p-1 w-1/2 border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w5.png"/>
          </div>
          <div class="md:p-2 p-1 w-1/2 border border-gray-300 rounded-lg">
            <img alt="gallery" class="w-full h-full object-cover object-center block rounded-md" src="/images/workshop/w1.png"/>
          </div>
        </div>

      </div>
    </div>
  </section>
  <Footer/>
</div>



  )
}

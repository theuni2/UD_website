import React from 'react'

export default function Course_one() {
  return (
    <div>
        <section class="text-gray-600 body-font bg-[#0f172a]">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-semibold text-orange-500">Creative Courses
        <br class="hidden lg:inline-block"/>
      </h1>
      <p class="mb-8 leading-relaxed text-white">Creative arts courses encompass a wide range of disciplines that nurture artistic talents and foster innovative thinking. These courses help students develop essential skills in visual communication, design, and artistic expression. By engaging in hands-on projects and learning from experienced professionals, students can build strong portfolios, gain practical experience, and prepare for successful careers in the creative industries.</p>
      {/* <div class="flex justify-center">
        <button class="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Button</button>
        <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-200 rounded text-lg">Button</button>
      </div> */}
    </div>
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      <img class="object-cover object-center rounded" alt="hero" src="/images/course_section/cre_courses.png"/>
    </div>
  </div>
</section>
    </div>
  )
}

import React from 'react'

export default function Offering() {
  return (
   <div className='bg-white' >
  <section className="text-gray-600 body-font  backdrop-blur-lg ">
    <div className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
      
      {/* Image on Left */}
      <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6 mb-10 md:mb-0">
        <img
          className="object-cover object-center rounded"
          alt="course"
          src="/images/course_section/offerings.png"
        />
      </div>

      {/* Text on Right */}
      <div className="lg:flex-grow md:w-1/2 lg:pl-24 md:pl-16 flex flex-col md:items-start md:text-left items-center text-center">
        <h1 className="title-font sm:text-4xl text-3xl mb-4 font-semibold text-orange-500">
          Courses We Offer
        </h1>
        <p className="mb-6 leading-relaxed">
          Creative arts courses encompass a wide range of disciplines that nurture artistic talents and foster innovative thinking.
          These courses help students develop essential skills in visual communication, design, and artistic expression. By engaging in
          hands-on projects and learning from experienced professionals, students can build strong portfolios, gain practical experience,
          and prepare for successful careers in the creative industries.
        </p>

        <div className="text-left space-y-4">
          <div>
            <h2 className="font-semibold text-blue-500 text-2xl">1. Design Course Overview</h2>
            <p>
              This course is designed to provide students with comprehensive skills and knowledge in various aspects of art and design.
              It includes workshops, skill-building sessions, portfolio reviews, and mentoring on various design fields.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-blue-500 text-2xl">2. Fashion Course Overview</h2>
            <p>
              This course is designed to provide students with the essential skills required to meet the basic qualification criteria for fashion
              design colleges. It includes practical workshops on fashion figure drawing, clothing illustrations, fabric textures, and various
              other aspects of fashion illustration.
            </p>
          </div>

          <div>
            <h2 className="font-semibold text-blue-500 text-2xl">Architecture, Visual Arts & Animation</h2>
            <p>
              For these we offer only portfolio reviews from top mentors from Pratt and Parsons.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

  )
}

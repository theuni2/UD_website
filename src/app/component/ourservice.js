// import React from 'react';

// export default function Ourservice() {
//   return (
//     <div>
//       <section
//         className="text-gray-600 body-font bg-white"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, rgba(229, 231, 235, 0.3) 1px, transparent 2px),
//             linear-gradient(to bottom, rgba(229, 231, 235, 0.3) 1px, transparent 2px)
//           `,
//           backgroundSize: '20px 20px',
//         }}
//         id='services'
//       >
//         <div className="container px-5 py-24 mx-auto max-w-screen-lg">
//           {/* Section Heading */}
//           <div className="flex flex-col items-center mb-12">
//             <div className="h-1 bg-gray-200 rounded overflow-hidden w-24 mb-4">
//               <div className="w-full h-full bg-indigo-500"></div>
//             </div>
//             <h1 className="text-gray-900 font-bold title-font text-3xl text-center">
//               Our Services
//             </h1>
//           </div>

//           {/* Cards Section */}
//           <div className="flex flex-wrap justify-center gap-6">
//             {/* Card 1 */}
//             <div className="p-4 md:w-1/2 lg:w-1/3">
//               <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4">
//                 <div className="rounded-lg h-64 overflow-hidden">
//                   <img
//                     alt="Profile Building"
//                     className="object-cover object-center h-full w-full"
//                     src="/images/profilebuilding.jpg"
//                   />
//                 </div>
//                 <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
//                   Profile Building
//                 </h2>
//                 <p className="text-base leading-relaxed mt-2 text-center">
//                   Career Exploration and Personal Development with Uni Discovery.
//                 </p>
//                 <div className="text-center">
//                   <a
//                     className="text-indigo-500 inline-flex items-center mt-3"
//                     href="/profile_building"
//                   >
//                     Learn More
//                     <svg
//                       fill="none"
//                       stroke="currentColor"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       className="w-4 h-4 ml-2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M5 12h14M12 5l7 7-7 7" />
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* Card 2 */}
//             <div className="p-4 md:w-1/2 lg:w-1/3">
//               <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4">
//                 <div className="rounded-lg h-64 overflow-hidden">
//                   <img
//                     alt="College Counselling"
//                     className="object-cover object-center h-full w-full"
//                     src="/images/conselling.jpg"
//                   />
//                 </div>
//                 <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
//                   College Counselling
//                 </h2>
//                 <p className="text-base leading-relaxed mt-2 text-center">
//                   Tailored college counselling for your academic journey.
//                 </p>
//                 <div className="text-center">
//                   <a
//                     className="text-indigo-500 inline-flex items-center mt-3"
//                     href="/counselling"
//                   >
//                     Learn More
//                     <svg
//                       fill="none"
//                       stroke="currentColor"
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       className="w-4 h-4 ml-2"
//                       viewBox="0 0 24 24"
//                     >
//                       <path d="M5 12h14M12 5l7 7-7 7" />
//                     </svg>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }



import React from 'react';

export default function Ourservice() {
  return (
    <div>
      <section
        className="text-gray-600 body-font bg-white"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(229, 231, 235, 0.3) 1px, transparent 2px),
            linear-gradient(to bottom, rgba(229, 231, 235, 0.3) 1px, transparent 2px)
          `,
          backgroundSize: '20px 20px',
        }}
        id="services"
      >
        <div className="container px-5 py-24 mx-auto max-w-screen-xl">
          {/* Section Heading */}
          <div className="flex flex-col items-center mb-12">
            <div className="h-1 bg-gray-200 rounded overflow-hidden w-24 mb-4">
              <div className="w-full h-full bg-indigo-500"></div>
            </div>
            <h1 className="text-gray-900 font-bold title-font text-3xl text-center">
              Our Services
            </h1>
          </div>

          {/* Cards Section */}
          <div className="flex flex-wrap justify-between">
            {/* Card 1 - Profile Building */}
            <div className="p-4 w-full sm:w-1/2 lg:w-1/3">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="Profile Building"
                    className="object-cover object-center h-full w-full"
                    src="/images/profilebuilding.jpg"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  Profile Building
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Career Exploration and Personal Development with Uni Discovery.
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/profile-building"
                  >
                    Explore Profile Building
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2 - College Counselling */}
            <div className="p-4 w-full sm:w-1/2 lg:w-1/3">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="College Counselling"
                    className="object-cover object-center h-full w-full"
                    src="/images/conselling.jpg"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  College Counselling
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Tailored college counselling for your academic journey.
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/counselling"
                  >
                    Explore College Counselling
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3 - Test Preparation */}
            <div className="p-4 w-full sm:w-1/2 lg:w-1/3">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="Test Preparation"
                    className="object-cover object-center h-full w-full"
                    src="/images/service_3.jpg"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  Test Preparation
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Get expert guidance to help you prepare confidently for your entrance exams.
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/test-prep"
                  >
                    Explore Test Preparation
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 4 - Psychometric Test */}
            <div className="p-4 w-full sm:w-1/2 lg:w-1/3 mx-auto">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="Psychometric Test"
                    className="object-cover object-center h-full w-full"
                    src="/images/four.png"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  Psychometric Test
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Discover your strengths, interests, and ideal career paths through personalized assessments.
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/psychometric-test"
                  >
                    Explore Psychometric Test
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Card 5 - Psychometric Test */}
            <div className="p-4 w-full sm:w-1/2 lg:w-1/3 mx-auto">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="Essay"
                    className="object-cover object-center h-full w-full"
                    src="/images/five.png"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  
Essay, SOP, LOR
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Have you ever thought about how to write an essay for University admission globally?
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/essay"
                  >
                    Explore Essay & SOP Guidance
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>


 <div className="p-4 w-full sm:w-1/2 lg:w-1/3 mx-auto">
              <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 h-full">
                <div className="rounded-lg h-64 overflow-hidden">
                  <img
                    alt="Essay"
                    className="object-cover object-center h-full w-full"
                    src="/images/six.png"
                  />
                </div>
                <h2 className="text-xl font-semibold title-font text-gray-900 mt-5 text-center">
                  
Interview Preparation
                </h2>
                <p className="text-base leading-relaxed mt-2 text-center">
                  Interview preparation for college admission can be a daunting task. 
                </p>
                <div className="text-center">
                  <a
                    className="text-indigo-500 inline-flex items-center mt-3 font-medium"
                    href="/summer_pro/interview"
                  >
                    Explore Interview Prep
                    <svg
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 ml-2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

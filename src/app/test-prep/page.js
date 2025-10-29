// "use client";
// import React from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import Nav from "../component/nav";
// import Footer from "../component/footer";

// const tests = [
//   "SAT",
//   "ACT",
//   "UCAT",
//   "EU MEDICINE EXAMS",
//   "LNAT",
//   "IELTS",
//   "TOEFL",
//   "PTE",
//   "GMAT",
//   "GRE",
// ];

// const glowPulseStyle = {
//   animation: 'glowPulse 2.5s ease-in-out infinite',
//   '@keyframes glowPulse': {
//     '0%, 100%': { boxShadow: '0 0 8px 0 rgba(106, 13, 173, 0.6)' },
//     '50%': { boxShadow: '0 0 20px 6px rgba(106, 13, 173, 0.9)' },
//   },
// };


// export default function TestPreparationPage() {
//   return (
//     <div>
//       <Nav />
//       <main className="min-h-screen bg-gradient-to-b from-white via-[#f9f9ff] to-white">
//         {/* Hero Section */}
//         <section className="relative w-full text-center py-24 px-6 md:px-10 lg:px-20">
//           <div className="absolute inset-0 bg-gradient-to-r from-[#6B46C1]/10 via-transparent to-[#6B46C1]/10 opacity-60"></div>
//           <div className="relative max-w-3xl mx-auto">
//             <h1 className="text-5xl md:text-6xl font-bold text-[#1E1E1E] leading-tight">
//               Prepare for Global Entrance Exams
//             </h1>
//             <p className="text-gray-600 mt-5 text-lg md:text-xl">
//               Explore our expertly crafted preparation programs designed to help you
//               excel in university and professional entrance exams worldwide.
//             </p>
//           </div>
//         </section>

//         {/* Test List Grid */}
//         <section className="relative z-10 max-w-5xl mx-auto px-6 mt-4 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {tests.map((test, index) => (
//             <motion.div
//               key={index}
//               whileHover={{ y: -5, scale: 1.02 }}
//               transition={{ duration: 0.25 }}
//               className="bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-[#6B46C1]/30 transition-all duration-300"
//             >
//               {/* <Link
//                 href={`/test-preparation/${test.toLowerCase().replace(/\s+/g, "-")}`}
//                 className="block text-center py-12 px-6"
//               > */}
//               <div  className="block text-center py-12 px-6"> 
//                 <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-3">{test}</h2>
//                 <p className="text-gray-500 text-sm max-w-xs mx-auto">
//                   Learn strategies, master concepts, and build confidence for your {test} exam.
//                 </p>
//               {/* </Link> */}
//                 </div>
//             </motion.div>
//           ))}
//         </section>

//         {/* Call to Action Section */}
//         <section className="relative bg-gradient-to-br from-blue-200 via-white to-blue-100 text-black py-20 px-6 md:px-10 lg:px-20 overflow-hidden">
//           <div className="absolute inset-0 bg-[url('/patterns/gradient-blur.svg')] opacity-20 bg-cover bg-center"></div>
//           <div className="relative max-w-4xl mx-auto text-center">
//             <h2 className="text-4xl md:text-5xl font-bold mb-4">
//               Ready to Begin Your Journey?
//             </h2>
//             <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">
//               Talk with our expert advisors to find the perfect preparation path
//               for your dream university or career destination.
//             </p>

//             {/* <motion.div
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.98 }}
//               className="inline-block"
//             >
//               <Link
//                 href="/book-a-call"
//                 className="inline-flex items-center justify-center bg-white text-[#6B46C1] font-semibold text-lg px-8 py-4 rounded-full shadow-md hover:shadow-xl hover:bg-[#f9f9ff] transition-all duration-300"
//               >
//                 📞 Book a Free Consultation
//               </Link>
//             </motion.div> */}
//              <div className="flex justify-center my-6">
//   <a href='/contact'>
 
  
//       <button
//       style={glowPulseStyle}
//       className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
//     >
//       Book a 1:1 Session
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         className="w-5 h-5 ml-2"
//         fill="none"
//         viewBox="0 0 24 24"
//         stroke="currentColor"
//       >
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//       </svg>
//     </button>
// </a>
   
//         </div>

//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   );
// }



"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Nav from "../component/nav";
import Footer from "../component/footer";
import '../component/patnership.css';

const tests = [
  "SAT",
  "ACT",
  "UCAT",
  "EU MEDICINE EXAMS",
  "LNAT",
  "IELTS",
  "TOEFL",
  "PTE",
  "GMAT",
  "GRE",
];

export default function TestPreparationPage() {
  return (
    <div className="bg-white">
      <Nav />

      {/* 🌟 Hero Section */}
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-blue-100">
        <section className="text-gray-600 body-font">
          <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
            
            {/* Glossy Tag */}
            <div className="mx-auto rounded-4xl bg-white/10 px-4 py-1 font-extrabold backdrop-blur-md shadow-md border border-orange-500 mb-2">
              Test Preparation
            </div>

            <div className="text-center lg:w-2/3 w-full">
              <h1 className="title-font sm:text-7xl text-3xl mb-4 text-gray-900 font-bold">
                Ace Your Global{" "}
                <span className="animated-gradient-text">
                   Entrance Exams
                </span>
              </h1>

              <p className="mb-8 leading-relaxed">
                Personalized coaching to help you conquer your dream exams. <br />
                From <span className="font-bold">strategy</span> and{" "}
                <span className="font-bold">practice</span> to{" "}
                <span className="font-bold">confidence building</span> — we guide
                you toward top scores in{" "}
                <span className="font-bold">
                  SAT, GMAT, GRE, IELTS
                </span>{" "}
                and more.
              </p>

              {/* Responsive Button Group */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
                <a href="/contact">
                  <button
                    style={{
                      animation: "glowPulse 2s infinite",
                      boxShadow: "0 0 10px rgba(106, 13, 173, 0.6)",
                    }}
                    className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110 w-full sm:w-auto"
                  >
                    Book a 1:1 Session
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 ml-2"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </a>

                <a href="#tests">
                  <button className="inline-flex items-center justify-center text-gray-700 bg-gray-100 border-2 border-blue-600 rounded-xl py-2 px-6 text-lg hover:bg-gray-200 w-full sm:w-auto">
                    Explore Tests
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 🧠 Test Grid Section */}
      <main className="bg-gradient-to-b from-white via-[#f9f9ff] to-white">
        <section
          id="tests"
          className="relative z-10 max-w-5xl mx-auto px-6 mt-10 pb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tests.map((test, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:border-[#6B46C1]/30 transition-all duration-300"
            >
              <div className="block text-center py-12 px-6">
                <h2 className="text-2xl font-semibold text-[#1E1E1E] mb-3">
                  {test}
                </h2>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">
                  Learn strategies, master concepts, and build confidence for your{" "}
                  {test} exam.
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        {/* CTA Section */}
        <section className="relative bg-gradient-to-br from-blue-200 via-white to-blue-100 text-black py-20 px-6 md:px-10 lg:px-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('/patterns/gradient-blur.svg')] opacity-20 bg-cover bg-center"></div>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-lg text-gray-800 mb-8 max-w-2xl mx-auto">
              Talk with our expert advisors to find the perfect preparation path
              for your dream university or career destination.
            </p>

            <div className="flex justify-center my-6">
              <a href="/contact">
                <button
                  style={{
                    animation: "glowPulse 2s infinite",
                    boxShadow: "0 0 10px rgba(106, 13, 173, 0.6)",
                  }}
                  className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
                >
                  Book a 1:1 Session
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


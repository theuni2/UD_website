// 'use client';

// import React, { useRef } from 'react';
// import emailjs from '@emailjs/browser';
// import '../patnership.css';

// const glowPulseStyle = {
//   animation: 'glowPulse 2.5s ease-in-out infinite'
// };

// export default function Hero() {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs.sendForm(
//       'service_dss4hbr',         // ✅ Your EmailJS Service ID
//       'template_vgt8laj',        // ✅ Your Template ID
//       form.current,
//       'pKw9md76NO9BmXPcI'        // ✅ Your Public Key
//     ).then(
//       (result) => {
//         console.log(result.text);
//         alert('Message sent successfully!');
//         form.current.reset();
//       },
//       (error) => {
//         console.error(error.text);
//         alert('Failed to send message.');
//       }
//     );
//   };

//   return (
//     <div>
//       <section
//         className="text-gray-100 body-font relative"
//         style={{
//           backgroundImage: "url('images/counselling_section/heroimg.png')",
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">
//               Tailored college counseling for your academic success
//             </h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Uni Discovery offers comprehensive college counselling services that transcend traditional approaches...
//             </p>
//           </div>
// <form ref={form} onSubmit={sendEmail} className="lg:w-2/6 md:w-1/2 bg-white bg-opacity-90 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900">
//             <h2 className="text-lg font-medium title-font mb-5">Request Your Free Consultation</h2>

//             <div className="relative mb-4">
//               <label htmlFor="full-name" className="leading-7 text-sm text-gray-600">Full Name*</label>
//               <input type="text" id="full-name" name="full-name" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email*</label>
//               <input type="email" id="email" name="email" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out required" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="number" className="leading-7 text-sm text-gray-600">Phone Number</label>
//               <input type="text" id="number" name="number" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="snme" className="leading-7 text-sm text-gray-600">School Name</label>
//               <input type="text" id="snme" name="snme" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="grades" className="leading-7 text-sm text-gray-600">Grades</label>
//               <input type="text" id="grades" name="grades" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="service" className="leading-7 text-sm text-gray-600">Service Interested In</label>
//               <select id="service" name="service" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-2 px-3 leading-8 transition-colors duration-200 ease-in-out">
//                 <option>College Admissions</option>
//                 <option>Profile Building</option>
//                 <option>Both</option>
//                 <option>Other</option>
//               </select>
//             </div>

//             <button type="submit" style={glowPulseStyle} className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Submit</button>
//             <p className="text-xs text-gray-500 mt-3">We'll get back to you shortly with more details.</p>
//           </form>
//         </div>
//       </section>
//     </div>
//   );
// }


// 'use client';

// import React from 'react';
// import Link from 'next/link'; // Swap with a standard <a> tag if not using Next.js routing
// import '../patnership.css';

// const glowPulseStyle = {
//   animation: 'glowPulse 2.5s ease-in-out infinite'
// };

// export default function Hero() {
//   return (
//     <div>
//       {/* Replaced static image background with a clean, deep gradient layout */}
//       <section className="text-gray-100 body-font relative bg-gradient-to-br from-gray-900 via-slate-900 to-black overflow-hidden py-24">
//         {/* Soft, modern glow rings in the background */}
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl z-0"></div>
//         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl z-0"></div>

//         <div className="container px-5 mx-auto flex flex-wrap items-center justify-between relative z-10 min-h-[50vh]">
          
//           {/* Left Column: Heading and copy */}
//           <div className="lg:w-1/2 md:w-1/2 md:pr-12 lg:pr-0 pr-0 flex flex-col justify-center">
//             <h1 className="title-font font-bold sm:text-5xl text-3xl text-white leading-tight">
//               Tailored college counseling for your academic success
//             </h1>
//             <p className="leading-relaxed mt-6 text-lg text-gray-300">
//               Uni Discovery offers comprehensive college counselling services that transcend traditional approaches...
//             </p>
//           </div>

//           {/* Right Column: Sleek, high-impact CTA Card routing to your dedicated Contact Page */}
//           <div className="lg:w-2/5 md:w-1/2 bg-white bg-opacity-5 backdrop-blur-md rounded-2xl p-10 border border-gray-800 flex flex-col w-full mt-12 md:mt-0 shadow-2xl">
//             <h2 className="text-2xl font-semibold title-font text-white mb-4">
//               Ready to Take the Next Step?
//             </h2>
//             <p className="text-gray-400 mb-8 leading-relaxed">
//               Connect with our experienced advisors to discuss your global university ambitions and build a strategic admission roadmap.
//             </p>

//             {/* Pulsing Action Button */}
//             <Link 
//               href="/contact" 
//               style={glowPulseStyle} 
//               className="text-white text-center font-medium bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3 px-8 focus:outline-none hover:opacity-95 rounded-xl text-lg transition-all transform hover:scale-[1.01]"
//             >
//               Book Free Consultation
//             </Link>

//             <p className="text-xs text-center text-gray-500 mt-4">
//               Takes less than a minute to secure your spot.
//             </p>
//           </div>

//         </div>
//       </section>
//     </div>
//   );
// }

'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import '../patnership.css'; // Make sure this contains your glowPulse animation if needed, though we handle transitions here too

export default function Hero() {
  return (
    <div>
      {/* Deep, premium dark gradient layout */}
      <section className="text-gray-100 body-font relative bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] overflow-hidden py-28 lg:py-36">
        
        {/* Dynamic, premium animated glow rings in the background */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -40, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] z-0"
        ></motion.div>
        
        <motion.div 
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -20, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[120px] z-0"
        ></motion.div>

        <div className="container px-6 md:px-12 mx-auto flex flex-wrap items-center justify-between relative z-10 max-w-7xl">
          
          {/* Left Column: Heading and copy with sleek intro animation */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 md:w-1/2 md:pr-12 lg:pr-8 pr-0 flex flex-col justify-center"
          >
            <h1 className="title-font font-extrabold sm:text-5xl lg:text-6xl text-4xl text-white leading-tight">
              Tailored college counseling for your{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                academic success
              </span>
            </h1>
            <p className="leading-relaxed mt-6 text-lg lg:text-xl text-gray-300 font-light">
              Uni Discovery offers comprehensive college counseling services that transcend traditional approaches, unlocking admission to the world's most prestigious universities.
            </p>
          </motion.div>

          {/* Right Column: High-impact Glassmorphic CTA Card */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:w-5/12 md:w-1/2 bg-white/[0.03] backdrop-blur-xl rounded-3xl p-8 lg:p-10 border border-white/10 flex flex-col w-full mt-12 md:mt-0 shadow-[0_0_50px_rgba(0,0,0,0.3)] hover:border-white/20 transition-colors duration-500"
          >
            <h2 className="text-2xl font-bold title-font text-white mb-3">
              Ready to Take the Next Step?
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed text-sm lg:text-base">
              Connect with our experienced advisors to discuss your global university ambitions and build a strategic admission roadmap.
            </p>

            {/* Pulsing Accent Action Button */}
            <Link 
              href="/contact" 
              className="text-white text-center font-semibold bg-gradient-to-r from-[#3B4CCA] via-[#5A14B5] to-[#6A0DAD] py-4 px-8 focus:outline-none rounded-2xl text-lg shadow-[0_4px_20px_rgba(90,20,181,0.4)] hover:shadow-[0_4px_30px_rgba(90,20,181,0.6)] transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Book Free Consultation
            </Link>

            <p className="text-xs text-center text-gray-500 mt-4 font-medium tracking-wide">
              Takes less than a minute to secure your spot.
            </p>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
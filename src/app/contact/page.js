

// "use client";

// import React, { useRef, useState } from "react";
// import Nav from "../component/nav";
// import Footer from "../component/footer";
// import emailjs from "@emailjs/browser";
// import { motion, AnimatePresence } from "framer-motion";
// import "../component/patnership.css";

// const glowPulseStyle = {
//   animation: "glowPulse 2.5s ease-in-out infinite",
// };

// export default function Page() {
//   const form = useRef();
//   const [showPopup, setShowPopup] = useState(false);

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     const formEl = form.current;
//     const formData = new FormData(formEl);

//     try {
//       const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
//         method: "POST",
//         body: formData,
//       });

//       const emailPromise = emailjs.sendForm(
//         "service_dss4hbr",
//         "template_vgt8laj",
//         formEl,
//         "pKw9md76NO9BmXPcI"
//       );

//       await Promise.all([zohoPromise, emailPromise]);

//       setShowPopup(true);
//       formEl.reset();
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong");
//     }
//   };
//   return (
//     <div>
//       <Nav />

//       <section
//         className="text-gray-100 body-font relative"
//         style={{
//           backgroundImage: "url('images/profile_building_hero.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">
//               Career Exploration and Personal Development with Uni Discovery
//             </h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Embark on a transformative journey of self-discovery and career
//               exploration with Uni Discovery. Our personalised approach extends
//               beyond traditional boundaries, focusing on profile building,
//               college exploration, and the cultivation of intellectual and
//               creative interests.
//             </p>
//           </div>

//           {/* FORM */}
//           <form
//             ref={form}
//             onSubmit={sendEmail}
//             className="lg:w-2/6 md:w-1/2 bg-white/90 rounded-xl p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900 shadow-xl backdrop-blur-md"
//           >
//             <h2 className="text-lg font-medium title-font mb-5">
//               Request Your Free Consultation
//             </h2>

//             {/* Full Name */}
//             <div className="flex gap-4">
//               {/* First Name */}
//               <input type="hidden" name="Company" value="Uni Discovery" />
//               <input type="hidden" name="Lead Status" value="New Lead" />
//               <div className="relative mb-4 ">
//                 <label className="leading-7 text-sm text-gray-600">
//                   First Name*
//                 </label>
//                 <input
//                   type="text"
//                   name="First Name"
//                   required
//                   className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>

//               {/* Last Name (Required by Zoho) */}
//               <div className="relative mb-4">
//                 <label className="leading-7 text-sm text-gray-600">
//                   Last Name*
//                 </label>
//                 <input
//                   type="text"
//                   name="Last Name"
//                   required
//                   className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Email*</label>
//               <input
//                 type="email"
//                 name="Email"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Phone */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">
//                 Phone Number
//               </label>
//               <input
//                 type="text"
//                 name="Phone"
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* School */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">
//                 School Name
//               </label>
//               <input
//                 type="text"
//                 name="LEADCF4"
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Grade */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Grades</label>
//               <input
//                 type="text"
//                 name="LEADCF3"
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Service */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">
//                 Service Interested In
//               </label>
//               <select
//                 name="LEADCF2"
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               >
//                 <option>College Admissions</option>
//                 <option>Profile Building</option>
//                 <option>Passion Project Accelerator</option>
//                 <option>Research Accelerator</option>
//                 <option>Shadowship</option>
//                 <option>Writing Competition</option>
//                 <option>Test Preparation</option>
//                 <option>Psychometric Test</option>
//                 <option>Boarding School Admissions</option>
//                 <option>All</option>
//                 <option>Other</option>
//               </select>
//             </div>

//             {/* Hidden Zoho Fields */}
//             <input type="hidden" name="Lead Source" value="Website" />
//             <input
//               type="hidden"
//               name="xnQsjsdp"
//               value="700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327"
//             />
//             <input
//               type="hidden"
//               name="xmIwtLD"
//               value="f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5"
//             />
//             <input type="hidden" name="actionType" value="TGVhZHM=" />
//             <input type="hidden" name="returnURL" value="null" />

//             <button
//               type="submit"
//               style={glowPulseStyle}
//               className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 px-8 rounded-xl shadow-lg hover:scale-105 transition"
//             >
//               Submit
//             </button>

//             <p className="text-xs text-gray-500 mt-3">
//               We'll get back to you shortly with more details.
//             </p>
//           </form>
//         </div>
//       </section>

//       {/* Popup */}
//       <AnimatePresence>
//         {showPopup && (
//           <motion.div
//             className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               className="bg-white/95 rounded-2xl p-8 relative w-96 shadow-2xl border border-gray-200 backdrop-blur-lg"
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               {/* Close */}
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
//               >
//                 ✖
//               </button>

//               {/* Success Icon */}
//               <div className="flex justify-center mb-4">
//                 <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl shadow-md">
//                   ✔
//                 </div>
//               </div>

//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
//                 Thank You 🎉
//               </h2>
//               <p className="text-gray-700 mb-6 text-center">
//                 🎓 You’re on the Waitlist!
//                 <br />
//                 You’ve taken the first step toward joining an exclusive
//                 community of students shaping their global futures with Uni
//                 Discovery. 🌍
//                 <br />
//                 <br />
//                 Our team will reach out as soon as spots open, giving you the
//                 chance for a 1:1 session with the founder—a unique opportunity
//                 to get personalized guidance and insights.
//                 <br />
//                 <br />
//                 💬 Join the WhatsApp group now to stay connected, get early
//                 updates, and access bonus resources before anyone else
//               </p>

//               <div className="flex justify-center">
//                 <a
//                   href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
//                 >
//                   Join WhatsApp Group
//                 </a>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// }

// 'use client';

// import React, { useRef } from 'react';
// import Nav from '../component/nav';
// import Footer from '../component/footer';
// import emailjs from '@emailjs/browser';
// import '../component/patnership.css';

// const glowPulseStyle = {
//   animation: 'glowPulse 2.5s ease-in-out infinite',
// };

// export default function Page() {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs.sendForm(
//       'service_dss4hbr',       // Service ID
//       'template_vgt8laj',      // Template ID
//       form.current,
//       'pKw9md76NO9BmXPcI'      // Public Key
//     )
//     .then((result) => {
//         console.log(result.text);
//         alert("Message sent successfully!");
//         form.current.reset(); // Optional: Reset form after submission
//     }, (error) => {
//         console.log(error.text);
//         alert("Failed to send message.");
//     });
//   };

//   return (
//     <div>
//         <Nav/>
//       <section className="text-gray-100 body-font relative" style={{
//         backgroundImage: "url('images/profile_building_hero.png')",
//         backgroundSize: "cover",
//         backgroundPosition: "center"
//       }}>
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">Career Exploration and Personal Development with Uni Discovery</h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Embark on a transformative journey of self-discovery and career exploration with Uni Discovery. Our personalised approach extends beyond traditional boundaries, focusing on profile building, college exploration, and the cultivation of intellectual and creative interests.
//             </p>
//           </div>

//        <form ref={form} onSubmit={sendEmail} className="lg:w-2/6 md:w-1/2 bg-white bg-opacity-90 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900">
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
//       <Footer/>
//     </div>
//   );
// }

// 'use client';

// import React, { useRef, useState } from 'react';
// import Nav from '../component/nav';
// import Footer from '../component/footer';
// import emailjs from '@emailjs/browser';
// import '../component/patnership.css';

// const glowPulseStyle = {
//   animation: 'glowPulse 2.5s ease-in-out infinite',
// };

// export default function Page() {
//   const form = useRef();
//   const [showPopup, setShowPopup] = useState(false);

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs.sendForm(
//       'service_dss4hbr',       // Service ID
//       'template_vgt8laj',      // Template ID
//       form.current,
//       'pKw9md76NO9BmXPcI'      // Public Key
//     )
//     .then((result) => {
//         console.log(result.text);
//         setShowPopup(true); // ✅ Show popup instead of alert
//         form.current.reset();
//     }, (error) => {
//         console.log(error.text);
//         alert("Failed to send message.");
//     });
//   };

//   return (
//     <div>
//       <Nav/>
//       <section className="text-gray-100 body-font relative" style={{
//         backgroundImage: "url('images/profile_building_hero.png')",
//         backgroundSize: "cover",
//         backgroundPosition: "center"
//       }}>
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">Career Exploration and Personal Development with Uni Discovery</h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Embark on a transformative journey of self-discovery and career exploration with Uni Discovery. Our personalised approach extends beyond traditional boundaries, focusing on profile building, college exploration, and the cultivation of intellectual and creative interests.
//             </p>
//           </div>

//           {/* FORM */}
//           <form ref={form} onSubmit={sendEmail} className="lg:w-2/6 md:w-1/2 bg-white bg-opacity-90 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900">
//             <h2 className="text-lg font-medium title-font mb-5">Request Your Free Consultation</h2>

//             <div className="relative mb-4">
//               <label htmlFor="full-name" className="leading-7 text-sm text-gray-600">Full Name*</label>
//               <input type="text" id="full-name" name="full-name" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
//             </div>

//             <div className="relative mb-4">
//               <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email*</label>
//               <input type="email" id="email" name="email" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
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

//       {/* ✅ Popup Modal */}
//       {showPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50">
//           <div className="bg-white rounded-lg p-6 relative w-96 shadow-lg">
//             {/* Close Button */}
//             <button
//               onClick={() => setShowPopup(false)}
//               className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-xl"
//             >
//               ✖
//             </button>

//             <h2 className="text-xl font-bold text-gray-900 mb-4">🎉 Thanks for filling out the form!</h2>
//             <p className="text-gray-700 mb-4">
//               You have joined the waiting list.
//               For now, join our exclusive WhatsApp Challenge for special content:
//             </p>
//             <a
//               href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-block bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
//             >
//               Join WhatsApp Group
//             </a>
//           </div>
//         </div>
//       )}

//       <Footer/>
//     </div>
//   );
// }

// updted code

// "use client";

// import React, { useRef, useState } from "react";
// import Nav from "../component/nav";
// import Footer from "../component/footer";
// import emailjs from "@emailjs/browser";
// import { motion, AnimatePresence } from "framer-motion";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import "../component/patnership.css";

// const glowPulseStyle = {
//   animation: "glowPulse 2.5s ease-in-out infinite",
// };

// export default function Page() {
//   const form = useRef();
//   const [showPopup, setShowPopup] = useState(false);
//   const [phoneValue, setPhoneValue] = useState("");

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     const formEl = form.current;
//     const formData = new FormData(formEl);

//     // Override the "Phone" field with the library value 
//     // react-phone-input-2 provides the value without the '+' by default (e.g., "918867906589")
//     formData.set("Phone", phoneValue);

//     try {
//       // 1. Send to Zoho CRM
//       const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
//         method: "POST",
//         body: formData,
//       });

//       // 2. Send to EmailJS
//       const emailPromise = emailjs.send(
//         "service_dss4hbr",
//         "template_vgt8laj",
//         {
//           first_name: formEl["First Name"].value,
//           last_name: formEl["Last Name"].value,
//           email: formEl["Email"].value,
//           phone: phoneValue, // Clean number sent here
//           school: formEl["LEADCF4"].value,
//           grade: formEl["LEADCF3"].value,
//           service: formEl["LEADCF2"].value,
//         },
//         "pKw9md76NO9BmXPcI"
//       );

//       await Promise.all([zohoPromise, emailPromise]);

//       setShowPopup(true);
//       setPhoneValue(""); // Reset phone state
//       formEl.reset();
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div>
//       <Nav />

//       <section
//         className="text-gray-100 body-font relative"
//         style={{
//           backgroundImage: "url('images/profile_building_hero.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">
//               Career Exploration and Personal Development with Uni Discovery
//             </h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Embark on a transformative journey of self-discovery and career
//               exploration with Uni Discovery. Our personalised approach extends
//               beyond traditional boundaries, focusing on profile building,
//               college exploration, and the cultivation of intellectual and
//               creative interests.
//             </p>
//           </div>

//           {/* FORM */}
//           <form
//             ref={form}
//             onSubmit={sendEmail}
//             className="lg:w-2/6 md:w-1/2 bg-white/90 rounded-xl p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900 shadow-xl backdrop-blur-md"
//           >
//             <h2 className="text-lg font-medium title-font mb-5">
//               Request Your Free Consultation
//             </h2>

//             {/* Name Fields */}
//             <div className="flex gap-4">
//               <input type="hidden" name="Company" value="Uni Discovery" />
//               <input type="hidden" name="Lead Status" value="New Lead" />
//               <div className="relative mb-4 w-1/2">
//                 <label className="leading-7 text-sm text-gray-600">First Name*</label>
//                 <input
//                   type="text"
//                   name="First Name"
//                   required
//                   className="w-full bg-white/70 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>

//               <div className="relative mb-4 w-1/2">
//                 <label className="leading-7 text-sm text-gray-600">Last Name*</label>
//                 <input
//                   type="text"
//                   name="Last Name"
//                   required
//                   className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Email*</label>
//               <input
//                 type="email"
//                 name="Email"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Phone Number with Library */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Phone Number*</label>
//               <PhoneInput
//                 country={"in"}
//                 value={phoneValue}
//                 onChange={(value) => setPhoneValue(`+${value}`)}
//                 containerClass="!w-full"
//                 inputClass="!w-full !h-10 !bg-white/80 !border-gray-300 !rounded-lg focus:!border-indigo-500 focus:!ring-2 focus:!ring-indigo-300 !text-base"
//                 buttonClass="!bg-white/80 !border-gray-300 !rounded-l-lg"
//                 inputProps={{
//                   name: "Phone",
//                   required: true,
//                 }}
//               />
//             </div>

//             {/* School */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">School Name*</label>
//               <input
//                 type="text"
//                 name="LEADCF4"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Grade */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Grades*</label>
//               <input
//                 type="text"
//                 name="LEADCF3"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Service */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Service Interested In*</label>
//               <select
//                 name="LEADCF2"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               >
//                 <option>College Admissions</option>
//                 <option>Profile Building</option>
//                 <option>Passion Project Accelerator</option>
//                 <option>Research Accelerator</option>
//                 <option>Shadowship</option>
//                 <option>Writing Competition</option>
//                 <option>Test Preparation</option>
//                 <option>Psychometric Test</option>
//                 <option>Boarding School Admissions</option>
//                 <option>All</option>
//                 <option>Other</option>
//               </select>
//             </div>

//             {/* Hidden Zoho Fields */}
//             <input type="hidden" name="Lead Source" value="Website" />
//             <input type="hidden" name="xnQsjsdp" value="700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327" />
//             <input type="hidden" name="xmIwtLD" value="f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5" />
//             <input type="hidden" name="actionType" value="TGVhZHM=" />
//             <input type="hidden" name="returnURL" value="null" />

//             <button
//               type="submit"
//               style={glowPulseStyle}
//               className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 px-8 rounded-xl shadow-lg hover:scale-105 transition"
//             >
//               Submit
//             </button>

//             <p className="text-xs text-gray-500 mt-3">
//               We'll get back to you shortly with more details.
//             </p>
//           </form>
//         </div>
//       </section>

//       {/* Success Popup */}
//       <AnimatePresence>
//         {showPopup && (
//           <motion.div
//             className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               className="bg-white/95 rounded-2xl p-8 relative w-96 shadow-2xl border border-gray-200 backdrop-blur-lg"
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
//               >
//                 ✖
//               </button>

//               <div className="flex justify-center mb-4">
//                 <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl shadow-md">
//                   ✔
//                 </div>
//               </div>

//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
//                 Thank You 🎉
//               </h2>
//               <p className="text-gray-700 mb-6 text-center text-sm">
//                 🎓 You’re on the Waitlist!
//                 <br /><br />
//                 Our team will reach out for your 1:1 session with the founder soon.
//                 <br /><br />
//                 💬 Join the WhatsApp group for early updates and bonus resources.
//               </p>

//               <div className="flex justify-center">
//                 <a
//                   href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
//                 >
//                   Join WhatsApp Group
//                 </a>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// }


// "use client";

// import React, { useRef, useState } from "react";
// import Nav from "../component/nav";
// import Footer from "../component/footer";
// import emailjs from "@emailjs/browser";
// import { motion, AnimatePresence } from "framer-motion";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import "../component/patnership.css";

// const glowPulseStyle = {
//   animation: "glowPulse 2.5s ease-in-out infinite",
// };

// export default function Page() {
//   const form = useRef();
//   const [showPopup, setShowPopup] = useState(false);
//   const [phoneValue, setPhoneValue] = useState("");

//   const sendEmail = async (e) => {
//     e.preventDefault();

//     const formEl = form.current;
//     const formData = new FormData(formEl);

//     // Override the "Phone" field with the library value 
//     // react-phone-input-2 provides the value without the '+' by default (e.g., "918867906589")
//     formData.set("Phone", phoneValue);

//     try {
//       // 1. Send to Zoho CRM
//       const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
//         method: "POST",
//         body: formData,
//       });

//       // 2. Send to EmailJS
//       const emailPromise = emailjs.send(
//         "service_dss4hbr",
//         "template_vgt8laj",
//         {
//           first_name: formEl["First Name"].value,
//           last_name: formEl["Last Name"].value,
//           email: formEl["Email"].value,
//           phone: phoneValue, // Clean number sent here
//           school: formEl["LEADCF4"].value,
//           undergrad_grade: formEl["LEADCF3"].value,
//           masters_work_ex: formEl["MastersWorkEx"].value,
//           service: formEl["LEADCF2"].value,
//         },
//         "pKw9md76NO9BmXPcI"
//       );

//       await Promise.all([zohoPromise, emailPromise]);

//       setShowPopup(true);
//       setPhoneValue(""); // Reset phone state
//       formEl.reset();
//     } catch (err) {
//       console.error(err);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div>
//       <Nav />

//       <section
//         className="text-gray-100 body-font relative"
//         style={{
//           backgroundImage: "url('images/profile_building_hero.png')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60 z-0"></div>

//         <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
//           <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
//             <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">
//               Career Exploration and Personal Development with Uni Discovery
//             </h1>
//             <p className="leading-relaxed mt-4 text-gray-200">
//               Embark on a transformative journey of self-discovery and career
//               exploration with Uni Discovery. Our personalised approach extends
//               beyond traditional boundaries, focusing on profile building,
//               college exploration, and the cultivation of intellectual and
//               creative interests.
//             </p>
//           </div>

//           {/* FORM */}
//           <form
//             ref={form}
//             onSubmit={sendEmail}
//             className="lg:w-2/6 md:w-1/2 bg-white/90 rounded-xl p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900 shadow-xl backdrop-blur-md"
//           >
//             <h2 className="text-lg font-medium title-font mb-5">
//               Request Your Consultation
//             </h2>

//             {/* Name Fields */}
//             <div className="flex gap-4">
//               <input type="hidden" name="Company" value="Uni Discovery" />
//               <input type="hidden" name="Lead Status" value="New Lead" />
//               <div className="relative mb-4 w-1/2">
//                 <label className="leading-7 text-sm text-gray-600">First Name*</label>
//                 <input
//                   type="text"
//                   name="First Name"
//                   required
//                   className="w-full bg-white/70 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>

//               <div className="relative mb-4 w-1/2">
//                 <label className="leading-7 text-sm text-gray-600">Last Name*</label>
//                 <input
//                   type="text"
//                   name="Last Name"
//                   required
//                   className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Email*</label>
//               <input
//                 type="email"
//                 name="Email"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Phone Number with Library */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Phone Number*</label>
//               <PhoneInput
//                 country={"in"}
//                 value={phoneValue}
//                 onChange={(value) => setPhoneValue(`+${value}`)}
//                 containerClass="!w-full"
//                 inputClass="!w-full !h-10 !bg-white/80 !border-gray-300 !rounded-lg focus:!border-indigo-500 focus:!ring-2 focus:!ring-indigo-300 !text-base"
//                 buttonClass="!bg-white/80 !border-gray-300 !rounded-l-lg"
//                 inputProps={{
//                   name: "Phone",
//                   required: true,
//                 }}
//               />
//             </div>

//             {/* School / College / Workplace */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">School / College / Workplace Name*</label>
//               <input
//                 type="text"
//                 name="LEADCF4"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Grade for Undergrad/Bachelors */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Grade (for Undergrad / Bachelors)*</label>
//               <input
//                 type="text"
//                 name="LEADCF3"
//                 placeholder="Enter grade or N/A"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Years / Work Ex for Masters-Grads */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Total Years / Work Ex (for Masters / Grads)*</label>
//               <input
//                 type="text"
//                 name="MastersWorkEx"
//                 placeholder="Enter years or N/A"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               />
//             </div>

//             {/* Service */}
//             <div className="relative mb-4">
//               <label className="leading-7 text-sm text-gray-600">Service Interested In*</label>
//               <select
//                 name="LEADCF2"
//                 required
//                 className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
//               >
//                 <option>College Admissions</option>
//                 <option>Profile Building</option>
//                 <option>Passion Project Accelerator</option>
//                 <option>Research Accelerator</option>
//                 <option>Shadowship</option>
//                 <option>Writing Competition</option>
//                 <option>Test Preparation</option>
//                 <option>Psychometric Test</option>
//                 <option>Boarding School Admissions</option>
//                 <option>All</option>
//                 <option>Other</option>
//               </select>
//             </div>

//             {/* Hidden Zoho Fields */}
//             <input type="hidden" name="Lead Source" value="Website" />
//             <input type="hidden" name="xnQsjsdp" value="700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327" />
//             <input type="hidden" name="xmIwtLD" value="f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5" />
//             <input type="hidden" name="actionType" value="TGVhZHM=" />
//             <input type="hidden" name="returnURL" value="null" />

//             <button
//               type="submit"
//               style={glowPulseStyle}
//               className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 px-8 rounded-xl shadow-lg hover:scale-105 transition"
//             >
//               Submit
//             </button>

//             <p className="text-xs text-gray-500 mt-3">
//               We'll get back to you shortly with more details.
//             </p>
//           </form>
//         </div>
//       </section>

//       {/* Success Popup */}
//       <AnimatePresence>
//         {showPopup && (
//           <motion.div
//             className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               className="bg-white/95 rounded-2xl p-8 relative w-96 shadow-2xl border border-gray-200 backdrop-blur-lg"
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ duration: 0.3 }}
//             >
//               <button
//                 onClick={() => setShowPopup(false)}
//                 className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
//               >
//                 ✖
//               </button>

//               <div className="flex justify-center mb-4">
//                 <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl shadow-md">
//                   ✔
//                 </div>
//               </div>

//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
//                 Thank You 🎉
//               </h2>
//               <p className="text-gray-700 mb-6 text-center text-sm">
//                 🎓 You’re on the Waitlist!
//                 <br /><br />
//                 Our team will reach out for your 1:1 session with the founder soon.
//                 <br /><br />
//                 💬 Join the WhatsApp group for early updates and bonus resources.
//               </p>

//               <div className="flex justify-center">
//                 <a
//                   href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
//                 >
//                   Join WhatsApp Group
//                 </a>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Footer />
//     </div>
//   );
// }



"use client";

import React, { useRef, useState } from "react";
import Nav from "../component/nav";
import Footer from "../component/footer";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../component/patnership.css";

const glowPulseStyle = {
  animation: "glowPulse 2.5s ease-in-out infinite",
};

export default function Page() {
  const form = useRef();
  const [showPopup, setShowPopup] = useState(false);
  const [phoneValue, setPhoneValue] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    const formEl = form.current;
    const formData = new FormData(formEl);

    // Override the "Phone" field with the library value 
    // react-phone-input-2 provides the value without the '+' by default (e.g., "918867906589")
    formData.set("Phone", phoneValue);

    try {
      // 1. Send to Zoho CRM
      const zohoPromise = fetch("https://crm.zoho.in/crm/WebToLeadForm", {
        method: "POST",
        body: formData,
      });

      // 2. Send to EmailJS
      const emailPromise = emailjs.send(
        "service_dss4hbr",
        "template_vgt8laj",
        {
          first_name: formEl["First Name"].value,
          last_name: formEl["Last Name"].value,
          email: formEl["Email"].value,
          phone: phoneValue, // Clean number sent here
          school: formEl["LEADCF4"].value,
          undergrad_grade: formEl["LEADCF3"].value,
          masters_work_ex: formEl["MastersWorkEx"].value,
          service: formEl["LEADCF2"].value,
        },
        "pKw9md76NO9BmXPcI"
      );

      await Promise.all([zohoPromise, emailPromise]);

      setShowPopup(true);
      setPhoneValue(""); // Reset phone state
      formEl.reset();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div>
      <Nav />

      <section
        className="text-gray-100 body-font relative"
        style={{
          backgroundImage: "url('images/profile_building_hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
          <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
            <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">
              Career Exploration and Personal Development with Uni Discovery
            </h1>
            <p className="leading-relaxed mt-4 text-gray-200">
              Embark on a transformative journey of self-discovery and career
              exploration with Uni Discovery. Our personalised approach extends
              beyond traditional boundaries, focusing on profile building,
              college exploration, and the cultivation of intellectual and
              creative interests.
            </p>
          </div>

          {/* FORM */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="lg:w-2/6 md:w-1/2 bg-white/90 rounded-xl p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900 shadow-xl backdrop-blur-md"
          >
            <h2 className="text-lg font-medium title-font mb-5">
              Request Your Consultation
            </h2>

            {/* Name Fields */}
            <div className="flex gap-4">
              <input type="hidden" name="Company" value="Uni Discovery" />
              <input type="hidden" name="Lead Status" value="New Lead" />
              <div className="relative mb-4 w-1/2">
                <label className="leading-7 text-sm text-gray-600">First Name*</label>
                <input
                  type="text"
                  name="First Name"
                  required
                  className="w-full bg-white/70 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
                />
              </div>

              <div className="relative mb-4 w-1/2">
                <label className="leading-7 text-sm text-gray-600">Last Name*</label>
                <input
                  type="text"
                  name="Last Name"
                  required
                  className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">Email*</label>
              <input
                type="email"
                name="Email"
                required
                className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
              />
            </div>

            {/* Phone Number with Library */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">Phone Number*</label>
              <PhoneInput
                country={"in"}
                value={phoneValue}
                onChange={(value) => setPhoneValue(`+${value}`)}
                containerClass="!w-full"
                inputClass="!w-full !h-10 !bg-white/80 !border-gray-300 !rounded-lg focus:!border-indigo-500 focus:!ring-2 focus:!ring-indigo-300 !text-base"
                buttonClass="!bg-white/80 !border-gray-300 !rounded-l-lg"
                inputProps={{
                  name: "Phone",
                  required: true,
                }}
              />
            </div>

            {/* School / College / Workplace */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">School / College / Workplace Name*</label>
              <input
                type="text"
                name="LEADCF4"
                required
                className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
              />
            </div>

            {/* Grade for Undergrad/Bachelors */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">Grade (for Undergrad / Bachelors)*</label>
              <input
                type="text"
                name="LEADCF3"
                placeholder="Enter grade or N/A"
                required
                className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
              />
            </div>

            {/* Years / Work Ex for Masters-Grads */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">Total Years / Work Ex (for Masters / Grads)*</label>
              <input
                type="text"
                name="MastersWorkEx"
                placeholder="Enter years or N/A"
                required
                className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
              />
            </div>

            {/* Service */}
            <div className="relative mb-4">
              <label className="leading-7 text-sm text-gray-600">Service Interested In*</label>
              <select
                name="LEADCF2"
                required
                className="w-full bg-white/80 rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300 text-base outline-none py-2 px-4 transition"
              >
                <option>College Admissions</option>
                <option>Profile Building</option>
                <option>Passion Project Accelerator</option>
                <option>Research Accelerator</option>
                <option>Shadowship</option>
                <option>Writing Competition</option>
                <option>Test Preparation</option>
                <option>Psychometric Test</option>
                <option>Boarding School Admissions</option>
                <option>Job Readiness</option>
                <option>All</option>
                <option>Other</option>
              </select>
            </div>

            {/* Hidden Zoho Fields */}
            <input type="hidden" name="Lead Source" value="Website" />
            <input type="hidden" name="xnQsjsdp" value="700024531e8bd49eeda61842c35ade4a3f32c8cb97adeb74c03e50b09bf95327" />
            <input type="hidden" name="xmIwtLD" value="f930a1a23f5cf33381249dddf1fc60174c3c29e053c313e792d26550746d4daebf906ad47d4b0104446d4bf6100f10c5" />
            <input type="hidden" name="actionType" value="TGVhZHM=" />
            <input type="hidden" name="returnURL" value="null" />

            <button
              type="submit"
              style={glowPulseStyle}
              className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-3 px-8 rounded-xl shadow-lg hover:scale-105 transition"
            >
              Submit
            </button>

            <p className="text-xs text-gray-500 mt-3">
              We'll get back to you shortly with more details.
            </p>
          </form>
        </div>
      </section>

      {/* Success Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white/95 rounded-2xl p-8 relative w-full max-w-md shadow-2xl border border-gray-200 backdrop-blur-lg"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold"
              >
                ✕
              </button>

              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl shadow-md">
                  ✔
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">
                Thank You 🎉
              </h2>

              <p className="text-gray-700 mb-6 text-center text-sm leading-relaxed">
                Team will reach out to you shortly. Our previous community is currently full. Please join our new community to receive regular updates, opportunities, and important announcements from us.
                <br /><br />
                We look forward to having you in our new community!
              </p>

              <div className="flex flex-col gap-3">
                {/* WhatsApp Group CTA */}
                <a
                  href="https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
                >
                  💬 Join New WhatsApp Community
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
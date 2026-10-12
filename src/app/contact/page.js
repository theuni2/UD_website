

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

import React, { useRef, useState, useEffect } from "react";
import Nav from "../component/nav";
import Footer from "../component/footer";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "../component/patnership.css";
import { ChevronDown, Check, X } from "lucide-react";

const SERVICES_LIST = [
  "College Admissions",
  "Profile Building",
  "Passion Project Accelerator",
  "Research Accelerator",
  "Shadowship",
  "Writing Competition",
  "Test Preparation",
  "Psychometric Test",
  "Boarding School Admissions",
  "Job Readiness",
  "Other",
];

const glowPulseStyle = {
  animation: "glowPulse 2.5s ease-in-out infinite",
};

export default function Page() {
  const form = useRef();
  const dropdownRef = useRef();
  const [showPopup, setShowPopup] = useState(false);
  const [phoneValue, setPhoneValue] = useState("");
  const [selectedServices, setSelectedServices] = useState(["College Admissions"]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [serviceError, setServiceError] = useState("");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleService = (service) => {
    setServiceError("");
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const removeService = (service, e) => {
    e?.stopPropagation();
    setSelectedServices((prev) => prev.filter((s) => s !== service));
  };

  const selectAllServices = () => {
    setServiceError("");
    setSelectedServices([...SERVICES_LIST]);
  };

  const clearAllServices = () => {
    setSelectedServices([]);
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (selectedServices.length === 0) {
      setServiceError("Please select at least one service.");
      setIsDropdownOpen(true);
      return;
    }
    setServiceError("");

    const formEl = form.current;
    const formData = new FormData(formEl);

    // Override the "Phone" field with the library value 
    // react-phone-input-2 provides the value without the '+' by default (e.g., "918867906589")
    formData.set("Phone", phoneValue);

    // Ensure all selected services are added to Zoho CRM formData
    formData.delete("LEADCF2");
    selectedServices.forEach((svc) => {
      formData.append("LEADCF2", svc);
    });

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
          service: selectedServices.join(", "),
        },
        "pKw9md76NO9BmXPcI"
      );

      await Promise.all([zohoPromise, emailPromise]);

      setShowPopup(true);
      setPhoneValue(""); // Reset phone state
      setSelectedServices(["College Admissions"]);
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

            {/* Service Multi-Select */}
            <div className="relative mb-4" ref={dropdownRef}>
              <label className="leading-7 text-sm text-gray-600 block mb-1">
                Service Interested In*{" "}
                <span className="text-xs text-indigo-600 font-normal">
                  (Select multiple options)
                </span>
              </label>

              {/* Hidden inputs to send each selected service in native form submission for Zoho CRM */}
              {selectedServices.map((service) => (
                <input
                  key={service}
                  type="hidden"
                  name="LEADCF2"
                  value={service}
                />
              ))}

              {/* Multi-Select Trigger Field */}
              <div
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className={`w-full min-h-[46px] bg-white/80 rounded-lg border cursor-pointer text-base py-2 px-3 transition flex items-center justify-between gap-2 flex-wrap ${
                  isDropdownOpen
                    ? "border-indigo-500 ring-2 ring-indigo-300"
                    : serviceError
                    ? "border-red-400 ring-1 ring-red-300"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="flex flex-wrap gap-1.5 items-center flex-1">
                  {selectedServices.length === 0 ? (
                    <span className="text-gray-400 text-sm py-0.5">
                      Select one or more services...
                    </span>
                  ) : (
                    selectedServices.map((service) => (
                      <span
                        key={service}
                        className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold px-2.5 py-1 rounded-md shadow-xs animate-in fade-in"
                      >
                        {service}
                        <button
                          type="button"
                          onClick={(e) => removeService(service, e)}
                          className="hover:text-indigo-900 hover:bg-indigo-100 rounded-full p-0.5 transition cursor-pointer"
                          title={`Remove ${service}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-gray-400 pl-1 shrink-0">
                  {selectedServices.length > 0 && (
                    <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full">
                      {selectedServices.length}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180 text-indigo-600" : ""
                    }`}
                  />
                </div>
              </div>

              {serviceError && (
                <p className="text-xs text-red-500 mt-1 font-medium">
                  {serviceError}
                </p>
              )}

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden text-gray-800"
                  >
                    {/* Dropdown Quick Actions Bar */}
                    <div className="flex items-center justify-between px-3.5 py-2.5 bg-gray-50 border-b border-gray-100 text-xs">
                      <span className="text-gray-500 font-medium">
                        {selectedServices.length} of {SERVICES_LIST.length} selected
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={selectAllServices}
                          className="text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
                        >
                          Select All
                        </button>
                        <span className="text-gray-300">|</span>
                        <button
                          type="button"
                          onClick={clearAllServices}
                          className="text-gray-500 hover:text-gray-800 font-medium cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>
                    </div>

                    {/* Options List */}
                    <div className="max-h-60 overflow-y-auto p-1.5 divide-y divide-gray-50">
                      {SERVICES_LIST.map((service) => {
                        const isSelected = selectedServices.includes(service);
                        return (
                          <div
                            key={service}
                            onClick={() => toggleService(service)}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm cursor-pointer transition select-none ${
                              isSelected
                                ? "bg-indigo-50/80 text-indigo-900 font-medium"
                                : "hover:bg-gray-50 text-gray-700"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-4 h-4 rounded flex items-center justify-center transition border ${
                                  isSelected
                                    ? "bg-indigo-600 border-indigo-600 text-white"
                                    : "border-gray-300 bg-white"
                                }`}
                              >
                                {isSelected && (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                )}
                              </div>
                              <span>{service}</span>
                            </div>
                            {isSelected && (
                              <span className="text-[11px] text-indigo-600 font-semibold">
                                Added
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer Done button */}
                    <div className="p-2 bg-gray-50 border-t border-gray-100 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(false)}
                        className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-1.5 rounded-lg font-medium transition cursor-pointer shadow-xs"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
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
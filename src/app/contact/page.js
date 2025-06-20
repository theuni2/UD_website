'use client';

import React, { useRef } from 'react';
import Nav from '../component/nav';
import Footer from '../component/footer';
import emailjs from '@emailjs/browser';
import '../component/patnership.css';

const glowPulseStyle = {
  animation: 'glowPulse 2.5s ease-in-out infinite',
};

export default function Page() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_dss4hbr',       // Service ID
      'template_vgt8laj',      // Template ID
      form.current,
      'pKw9md76NO9BmXPcI'      // Public Key
    )
    .then((result) => {
        console.log(result.text);
        alert("Message sent successfully!");
        form.current.reset(); // Optional: Reset form after submission
    }, (error) => {
        console.log(error.text);
        alert("Failed to send message.");
    });
  };

  return (
    <div>
        <Nav/>
      <section className="text-gray-100 body-font relative" style={{
        backgroundImage: "url('images/profile_building_hero.png')",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="container px-5 py-24 mx-auto flex flex-wrap items-center relative z-10">
          <div className="lg:w-3/5 md:w-1/2 md:pr-16 lg:pr-0 pr-0">
            <h1 className="title-font font-bold sm:text-5xl text-2xl text-white">Career Exploration and Personal Development with Uni Discovery</h1>
            <p className="leading-relaxed mt-4 text-gray-200">
              Embark on a transformative journey of self-discovery and career exploration with Uni Discovery. Our personalised approach extends beyond traditional boundaries, focusing on profile building, college exploration, and the cultivation of intellectual and creative interests.
            </p>
          </div>

       <form ref={form} onSubmit={sendEmail} className="lg:w-2/6 md:w-1/2 bg-white bg-opacity-90 rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 text-gray-900">
            <h2 className="text-lg font-medium title-font mb-5">Request Your Free Consultation</h2>

            <div className="relative mb-4">
              <label htmlFor="full-name" className="leading-7 text-sm text-gray-600">Full Name*</label>
              <input type="text" id="full-name" name="full-name" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
            </div>

            <div className="relative mb-4">
              <label htmlFor="email" className="leading-7 text-sm text-gray-600">Email*</label>
              <input type="email" id="email" name="email" required className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out required" />
            </div>

            <div className="relative mb-4">
              <label htmlFor="number" className="leading-7 text-sm text-gray-600">Phone Number</label>
              <input type="text" id="number" name="number" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
            </div>

            <div className="relative mb-4">
              <label htmlFor="snme" className="leading-7 text-sm text-gray-600">School Name</label>
              <input type="text" id="snme" name="snme" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
            </div>

            <div className="relative mb-4">
              <label htmlFor="grades" className="leading-7 text-sm text-gray-600">Grades</label>
              <input type="text" id="grades" name="grades" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out" />
            </div>

            <div className="relative mb-4">
              <label htmlFor="service" className="leading-7 text-sm text-gray-600">Service Interested In</label>
              <select id="service" name="service" className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none py-2 px-3 leading-8 transition-colors duration-200 ease-in-out">
                <option>College Admissions</option>
                <option>Profile Building</option>
                <option>Both</option>
                <option>Other</option>
              </select>
            </div>

            <button type="submit" style={glowPulseStyle} className="text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-8 focus:outline-none hover:bg-indigo-600 rounded text-lg">Submit</button>
            <p className="text-xs text-gray-500 mt-3">We'll get back to you shortly with more details.</p>
          </form>
        </div>
      </section>
      <Footer/>
    </div>
  );
}


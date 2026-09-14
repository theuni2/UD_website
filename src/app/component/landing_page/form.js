'use client';

import React, { useState, useEffect, useRef } from 'react';
import 'intl-tel-input/build/css/intlTelInput.css';
import emailjs from '@emailjs/browser';

export default function Form() {
  const [submitted, setSubmitted] = useState(false);
  const phoneRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      if (typeof window !== 'undefined' && phoneRef.current) {
        const intlTelInput = (await import('intl-tel-input')).default;
        intlTelInput(phoneRef.current, {
          initialCountry: 'in',
          separateDialCode: true,
          utilsScript:
            'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js',
        });
      }
    };

    init();
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_pomzcai',
        'template_9z9d23a',
        formRef.current,
        'VdBewnQJUPpmPqz47'
      )
      .then(
        (result) => {
          console.log(result.text);
          setSubmitted(true);
        },
        (error) => {
          console.log(error.text);
          alert('Failed to send message.');
        }
      );
  };

  return (
    <div className="bg-white">
      <section className="text-gray-600 body-font">
        <div className="container px-4 sm:px-6 md:px-10 lg:px-24 py-12 mx-auto">
          {submitted ? (
            <div className="max-w-xl mx-auto bg-white border-2 border-green-500 rounded-3xl p-8 text-center shadow-xl">
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-green-100 text-green-600 text-2xl mb-4">✔</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Thank You 🎉</h2>
              <p className="text-gray-700 mb-6 text-sm leading-relaxed">
                Our previous community is currently full. Please join our new community to receive regular updates, opportunities, and important announcements from us.<br/><br/>
                We look forward to having you in our new community!
              </p>
              <a
                href="https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition hover:scale-105 text-center"
              >
                💬 Join New WhatsApp Community
              </a>
            </div>
          ) : (
            <>
              <div className="text-center mb-10">
                <h1 className="text-2xl sm:text-3xl font-medium text-gray-900 mb-4">
                  Schedule a 1:1 meeting with a Uni Discovery Advisor and take the first step toward your dream university journey.
                </h1>
                <p className="leading-relaxed text-base text-gray-600">
                  Book a FREE consultation now and receive personalized advice tailored to your admission goals.
                </p>
              </div>

              <form
                ref={formRef}
                onSubmit={sendEmail}
                className="w-full max-w-2xl mx-auto p-6 sm:p-8 border-2 border-gray-300 rounded-3xl shadow-lg"
              >
            <div className="flex flex-wrap -mx-2 mb-4">
              {/* Name */}
              <div className="w-full sm:w-1/2 px-2 mb-4">
                <label htmlFor="name" className="text-sm text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                />
              </div>

              {/* Email */}
              <div className="w-full sm:w-1/2 px-2 mb-4">
                <label htmlFor="email" className="text-sm text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                />
              </div>

              {/* Phone */}
              <div className="w-full sm:w-1/2 px-2 mb-4">
                <label htmlFor="phone" className="text-sm text-gray-700">
                  Phone Number
                </label>
                <input
                  ref={phoneRef}
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                  placeholder="Phone Number"
                />
              </div>

              {/* Date of Birth */}
              <div className="w-full sm:w-1/2 px-2 mb-4">
                <label htmlFor="dob" className="text-sm text-gray-700">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  required
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                />
              </div>

              {/* School */}
              <div className="w-full px-2 mb-4">
                <label htmlFor="school" className="text-sm text-gray-700">
                  School Name
                </label>
                <input
                  type="text"
                  id="school"
                  name="school"
                  required
                  className="w-full mt-1 p-2 border border-gray-300 rounded"
                />
              </div>
            </div>

            {/* Source */}
            <div className="w-full px-2 mb-6">
              <label htmlFor="source" className="text-sm text-gray-700">
                How did you hear about us? <span className="text-red-500">*</span>
              </label>
              <select
                id="source"
                name="source"
                required
                className="w-full mt-1 p-2 border border-gray-300 rounded bg-white text-gray-700"
              >
                <option value="">Select an option</option>
                <option value="Instagram">Instagram</option>
                <option value="Facebook">Facebook</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Google Search">Google Search</option>
                <option value="Friend/Referral">Friend or Referral</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Submit */}
            <div className="text-center w-full">
              <button
                type="submit"
                style={{
                  animation: 'glowPulse 2s infinite',
                  boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
                }}
                className="inline-flex w-full items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
              >
                Submit
              </button>
            </div>
          </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

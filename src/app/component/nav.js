'use client';

import { useState } from 'react';

export default function Nav() {
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div>
      <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
            <img
              src="/images/logo.png"
              alt="logo"
              className="w-14 h-14 text-white p-2 bg-gray-300 border-orange-400 border rounded-full"
            />
            <span
              className="ml-3 font-extrabold text-2xl"
              style={{ fontFamily: '"Times New Roman","Times","serif"' }}
            >
              Uni Discovery
            </span>
          </a>
          <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center gap-4">
            <a className="hover:text-orange-400 font-bold" href='/'>Home</a>
            <a className="hover:text-orange-400 font-bold" href='/profile_building'>Profile Building</a>
            <a className="hover:text-orange-400 font-bold" href='/counselling'>College Counselling</a>
           

            {/* Dropdown Menu */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="hover:text-orange-400 font-bold flex items-center gap-1"
              >
                Resources
                <svg
                  className="w-4 h-4 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isDropdownOpen && (
                <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-44 border border-gray-200">
                  {/* <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium cursor-pointer">
                    FAQ
                  </a> */}
                  <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium cursor-pointer" href='/courses'>
                    Courses
                  </a>
                  <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium cursor-pointer" href='/workshop'>
                    Workshops
                  </a>
                </div>
              )}
            </div>
          </nav>

          <button className="inline-flex items-center bg-blue-500 border py-1 px-3 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-4xl text-white text-base mt-4 md:mt-0 font-bold shadow-2xl">
            Contact Us
          </button>
        </div>
      </header>
    </div>
  );
}

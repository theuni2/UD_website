'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Nav() {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
      <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
        {/* Logo Section */}
        <a className="flex title-font font-medium items-center text-gray-900" href='/'>
          <img
            src="/images/logo.png"
            alt="logo"
            className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
          />
          <span
            className="ml-3 font-extrabold text-2xl"
            style={{ fontFamily: '"Times New Roman","Times","serif"' }}
          >
            Uni Discovery
          </span>
        </a>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-wrap items-center text-base gap-6">
          <a className="hover:text-orange-400 font-bold" href="/">Home</a>
          <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
          <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

          {/* Dropdown */}
          {/* <div className="relative">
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
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/courses">
                  Courses
                </a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/workshop">
                  Workshops
                </a>
              </div>
            )}
          </div> */}
        </nav>

        {/* Contact Us Button */}
        <div className="hidden md:block">
          <a href="/contact">
            <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
              Contact Us
            </button>
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden px-6 pb-4">
          <nav className="flex flex-col gap-3 text-base">
            <a className="hover:text-orange-400 font-bold" href="/">Home</a>
            <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
            <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
            
            {/* <div>
              <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
  Resources
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
</summary>

                <div className="pl-4 mt-2 flex flex-col gap-2">
                  <a className="text-gray-700 font-medium hover:text-orange-400" href="/courses">Courses</a>
                  <a className="text-gray-700 font-medium hover:text-orange-400" href="/workshop">Workshops</a>
                </div>
              </details>
            </div> */}


            <a href="/contact">
              <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
                Contact Us
              </button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

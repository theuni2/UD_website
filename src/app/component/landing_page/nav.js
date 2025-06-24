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
       <div>
        </div>
      )}
    </header>
  );
}


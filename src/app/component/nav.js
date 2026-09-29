'use client';

import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Nav() {
  const [isUgOpen, setUgOpen] = useState(false); // State for Under Graduate Dropdown
  const [isStudyOpen, setStudyOpen] = useState(false);
  const [isBlogOpen, setBlogOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
      <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
        {/* Logo Section */}
        <a className="flex title-font font-medium items-center text-gray-900" href="/">
          <img
            src="/images/logo.png"
            alt="logo"
            className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
          />
          <span
            className="ml-3 font-extrabold text-xl lg:text-2xl whitespace-nowrap"
            style={{ fontFamily: '"Times New Roman","Times","serif"' }}
          >
            Uni Discovery
          </span>
        </a>

        {/* Hamburger Icon */}
        <button
          aria-label="Toggle navigation menu"
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-wrap items-center text-base gap-4 lg:gap-6 relative">
          <a className="hover:text-orange-400 font-bold" href="/">Home</a>
          

          {/* Under Graduate Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setUgOpen(!isUgOpen); setStudyOpen(false); setBlogOpen(false); }}
              className="hover:text-orange-400 font-bold flex items-center gap-1 text-[#3B4CCA]"
            >
              Undergrad <ChevronDown className="w-4 h-4" />
            </button>

            {isUgOpen && (
              <div className="absolute left-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/profile-building">Profile Building</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/counselling">College Counselling</a>
                <a className="block px-4 py-2 text-[#3B4CCA] hover:bg-orange-100 font-semibold" href="/admission">Our Admits</a>
              </div>
            )}
          </div>

          <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/masters-admissions">Postgrad Admissions</a>
          <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/job-readiness">Job Readiness</a>
          <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Prep</a>

          {/* Study Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setStudyOpen(!isStudyOpen); setUgOpen(false); setBlogOpen(false); }}
              className="hover:text-orange-400 font-bold flex items-center gap-1"
            >
              Study <ChevronDown className="w-4 h-4" />
            </button>

            {isStudyOpen && (
              <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/us">🇺🇸 Study in USA</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
                {/* <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a> */}
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

                {/* Europe Group */}
                <div className="px-4 pt-2 border-t border-gray-200 mt-1">
                  <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
                  <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
                  <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
                  <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
                  <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
                </div>
              </div>
            )}
          </div>

          {/* Blog Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setBlogOpen(!isBlogOpen); setUgOpen(false); setStudyOpen(false); }}
              className="hover:text-orange-400 font-bold flex items-center gap-1"
            >
              Blog <ChevronDown className="w-4 h-4" />
            </button>

            {isBlogOpen && (
              <div className="absolute right-0 z-50 mt-2 bg-white shadow-xl rounded-2xl py-3 w-80 md:w-96 border border-gray-200 max-h-[480px] overflow-y-auto">
                <div className="px-4 py-1 text-xs font-bold text-gray-400 uppercase tracking-wider">Admissions & Strategy</div>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/us-college-admissions-timeline-india">🇺🇸 US College Admissions Timeline</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/extracurriculars-for-ivy-league-admissions">🏆 Extracurriculars for Ivy League</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/uk-university-admissions-for-indian-students-guide">🇬🇧 UK University Admissions Guide</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student">🩺 Study Medicine in the UK</a>

                <div className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider border-t border-gray-100 mt-2">Test Prep & Board Selection</div>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/sat-vs-act-for-indian-students">📝 SAT vs ACT: Complete 2026 Guide</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/ib-vs-a-levels-vs-cbse-global-universities">📚 IB vs A-Levels vs CBSE</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india">🎯 IB vs CBSE vs IGCSE</a>

                <div className="px-4 pt-3 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider border-t border-gray-100 mt-2">Essays, Postgrad & Career</div>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/college-application-essay-guide">✍️ US College Essay Guide</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/ucas-personal-statement-guide-2026">📄 UCAS Personal Statement (2026 Format)</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/masters-us-vs-uk-india">🎓 Masters in US vs UK</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/mba-admissions-2026-what-business-schools-want">💼 MBA Admissions: Beyond GMAT</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/psychometric-test-career-guidance-students">🧭 Psychometric Tests for Career</a>
                <a className="block px-4 py-1.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium" href="/blogs/top-boarding-schools-uk-indian-students">🏫 Top UK Boarding Schools</a>
              </div>
            )}
          </div>

          {/* Book Link */}
          <a className="hover:text-orange-500 font-extrabold text-[#E05A1B] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 transition-colors" href="/book">
            <span>📖</span> Our Book
          </a>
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

            {/* Under Graduate Dropdown for Mobile */}
            <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1 text-[#3B4CCA]">
                Undergrad
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/profile-building">Profile Building</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/counselling">College Counselling</a>
                <a className="text-[#3B4CCA] font-semibold hover:text-orange-400" href="/admission">Our Admits</a>
              </div>
            </details>

            <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/masters-admissions">Postgrad Admissions</a>
            <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/job-readiness">Job Readiness</a>
            <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Prep</a>

            {/* Study Dropdown for Mobile */}
            <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
                Study
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/us">🇺🇸 USA</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

                <details className="group mt-1">
                  <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm list-none flex items-center gap-1">
                    🇪🇺 Europe <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
                    <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
                    <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
                    <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
                    <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
                  </div>
                </details>
              </div>
            </details>

            {/* Blog Dropdown for Mobile */}
            <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
                Blog
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2 text-sm">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/us-college-admissions-timeline-india">🇺🇸 US Admissions Timeline</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/extracurriculars-for-ivy-league-admissions">🏆 Extracurriculars for Ivy League</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/sat-vs-act-for-indian-students">📝 SAT vs ACT Guide</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/college-application-essay-guide">✍️ College Essay Guide</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ucas-personal-statement-guide-2026">📄 UCAS Personal Statement</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/uk-university-admissions-for-indian-students-guide">🇬🇧 UK Admissions Guide</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ib-vs-a-levels-vs-cbse-global-universities">📚 IB vs A-Levels vs CBSE</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/masters-us-vs-uk-india">🎓 Masters in US vs UK</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/mba-admissions-2026-what-business-schools-want">💼 MBA Admissions: Beyond GMAT</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/psychometric-test-career-guidance-students">🧭 Psychometric Test Guide</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/top-boarding-schools-uk-indian-students">🏫 UK Boarding Schools</a>
              </div> 
            </details>

            <a className="hover:text-orange-500 font-bold text-[#E05A1B] flex items-center gap-1.5 py-1" href="/book">
              <span>📖</span> Our Book
            </a>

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
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, BookOpen } from 'lucide-react';

export default function Nav() {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'ug' | 'study' | 'blog' | null
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({
    ug: false,
    study: false,
    blog: false,
  });

  const navRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleMobileSection = (section) => {
    setMobileExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/80 transition-all">
      <div ref={navRef} className="max-w-7xl mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">
          
          {/* Logo Section */}
          <Link 
            href="/" 
            onClick={closeDropdowns} 
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <img
              src="/images/logo.png"
              alt="Uni Discovery Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 text-white p-0.5 bg-gray-100 border border-orange-400 rounded-full object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span
              className="font-extrabold text-lg sm:text-xl lg:text-[22px] whitespace-nowrap text-gray-900 tracking-tight"
              style={{ fontFamily: '"Times New Roman","Times","serif"' }}
            >
              Uni Discovery
            </span>
          </Link>

          {/* Desktop Nav - Exactly original options with reduced font size & compact spacing */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[13px] font-medium text-gray-700">
            
            {/* Home */}
            <Link 
              href="/" 
              className="px-2 py-1.5 rounded-md hover:text-orange-500 hover:bg-orange-50/50 transition-colors"
            >
              Home
            </Link>

            {/* Profile Building Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('pb')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => toggleDropdown('pb')}
                className={`px-2 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  activeDropdown === 'pb'
                    ? 'text-blue-600 bg-blue-50/70 font-semibold'
                    : 'text-[#3B4CCA] font-semibold hover:text-orange-500 hover:bg-orange-50/50'
                }`}
              >
                <span>Profile Building</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'pb' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'pb' && (
                <div className="absolute top-full left-0 pt-1.5 w-64 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 py-2 ring-1 ring-black/5">
                    <Link 
                      href="/profile-building" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-gray-900 font-bold hover:bg-orange-50 hover:text-orange-500 border-b border-gray-100 pb-2 mb-1 transition-colors"
                    >
                      Profile Building Overview
                    </Link>
                    <Link 
                      href="/research-accelerator" 
                      onClick={closeDropdowns}
                      className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      <span>🔬</span> Research Accelerator
                    </Link>
                    <Link 
                      href="/essay-accelerator" 
                      onClick={closeDropdowns}
                      className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      <span>✍️</span> Writing Accelerator
                    </Link>
                    <Link 
                      href="/passion-project-accelerator" 
                      onClick={closeDropdowns}
                      className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      <span>🚀</span> Passion Project Accelerator
                    </Link>
                    <Link 
                      href="/shadowship" 
                      onClick={closeDropdowns}
                      className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      <span>💼</span> Shadowship
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Undergrad Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('ug')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => toggleDropdown('ug')}
                className={`px-2 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  activeDropdown === 'ug'
                    ? 'text-blue-600 bg-blue-50/70 font-semibold'
                    : 'text-[#3B4CCA] font-semibold hover:text-orange-500 hover:bg-orange-50/50'
                }`}
              >
                <span>Undergrad</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'ug' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'ug' && (
                <div className="absolute top-full left-0 pt-1.5 w-56 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 py-1.5 ring-1 ring-black/5">
                    <Link 
                      href="/profile-building" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      Profile Building
                    </Link>
                    <Link 
                      href="/counselling" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      College Counselling
                    </Link>
                    <Link 
                      href="/performing-arts" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      Performing & Fine Arts
                    </Link>
                    <Link 
                      href="/sports-recruitment" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors"
                    >
                      Sports Recruitment
                    </Link>
                    <Link 
                      href="/admission" 
                      onClick={closeDropdowns}
                      className="block px-3.5 py-1.5 text-xs text-[#3B4CCA] hover:bg-orange-50 hover:text-orange-500 font-semibold transition-colors"
                    >
                      Our Admits
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Postgrad Admissions */}
            <Link 
              href="/masters-admissions" 
              className="px-2 py-1.5 rounded-md font-semibold text-[#3B4CCA] hover:text-orange-500 hover:bg-orange-50/50 transition-colors whitespace-nowrap"
            >
              Postgrad Admissions
            </Link>

            {/* Job Readiness */}
            <Link 
              href="/job-readiness" 
              className="px-2 py-1.5 rounded-md font-semibold text-[#3B4CCA] hover:text-orange-500 hover:bg-orange-50/50 transition-colors whitespace-nowrap"
            >
              Job Readiness
            </Link>

            {/* Test Prep */}
            <Link 
              href="/test-prep" 
              className="px-2 py-1.5 rounded-md font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50/50 transition-colors whitespace-nowrap"
            >
              Test Prep
            </Link>

            {/* Study Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('study')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => toggleDropdown('study')}
                className={`px-2 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  activeDropdown === 'study'
                    ? 'text-orange-500 bg-orange-50/50 font-semibold'
                    : 'text-gray-700 font-medium hover:text-orange-500 hover:bg-orange-50/50'
                }`}
              >
                <span>Study</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'study' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'study' && (
                <div className="absolute top-full left-0 pt-1.5 w-64 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-200/80 py-2 ring-1 ring-black/5">
                    <Link href="/study/us" onClick={closeDropdowns} className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors">
                      <span>🇺🇸</span> Study in USA
                    </Link>
                    <Link href="/study/canada" onClick={closeDropdowns} className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors">
                      <span>🇨🇦</span> Study in Canada
                    </Link>
                    <Link href="/study/hongkong" onClick={closeDropdowns} className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors">
                      <span>🇭🇰</span> Study in Hong Kong
                    </Link>
                    <Link href="/study/uk" onClick={closeDropdowns} className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors whitespace-nowrap">
                      <span>🇬🇧</span> Study in United Kingdom
                    </Link>
                    <Link href="/study/china" onClick={closeDropdowns} className="flex items-center gap-2 px-3.5 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium transition-colors">
                      <span>🇨🇳</span> Study in China
                    </Link>

                    {/* Europe Group */}
                    <div className="px-3.5 pt-2 border-t border-gray-100 mt-1">
                      <span className="block text-gray-400 text-[11px] font-bold uppercase tracking-wider mb-1">Europe</span>
                      <div className="grid grid-cols-2 gap-1">
                        <Link href="/study/germany" onClick={closeDropdowns} className="text-xs text-gray-700 hover:text-orange-500 font-medium py-1">🇩🇪 Germany</Link>
                        <Link href="/study/france" onClick={closeDropdowns} className="text-xs text-gray-700 hover:text-orange-500 font-medium py-1">🇫🇷 France</Link>
                        <Link href="/study/spain" onClick={closeDropdowns} className="text-xs text-gray-700 hover:text-orange-500 font-medium py-1">🇪🇸 Spain</Link>
                        <Link href="/study/switzerland" onClick={closeDropdowns} className="text-xs text-gray-700 hover:text-orange-500 font-medium py-1">🇨🇭 Switzerland</Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Blog Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('blog')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => toggleDropdown('blog')}
                className={`px-2 py-1.5 rounded-md flex items-center gap-1 transition-colors ${
                  activeDropdown === 'blog'
                    ? 'text-orange-500 bg-orange-50/50 font-semibold'
                    : 'text-gray-700 font-medium hover:text-orange-500 hover:bg-orange-50/50'
                }`}
              >
                <span>Blog</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'blog' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'blog' && (
                <div className="absolute top-full right-0 pt-1.5 w-80 md:w-96 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="bg-white rounded-xl shadow-xl border border-gray-200/80 py-2.5 px-1 max-h-[460px] overflow-y-auto ring-1 ring-black/5">
                    <div className="px-3 py-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Admissions & Strategy</div>
                    <Link href="/blogs/us-college-admissions-timeline-india" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🇺🇸 US College Admissions Timeline
                    </Link>
                    <Link href="/blogs/extracurriculars-for-ivy-league-admissions" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🏆 Extracurriculars for Ivy League
                    </Link>
                    <Link href="/blogs/uk-university-admissions-for-indian-students-guide" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🇬🇧 UK University Admissions Guide
                    </Link>
                    <Link href="/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🩺 Study Medicine in the UK
                    </Link>

                    <div className="px-3 pt-2.5 pb-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider border-t border-gray-100 mt-1.5">Test Prep & Board Selection</div>
                    <Link href="/blogs/sat-vs-act-for-indian-students" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      📝 SAT vs ACT: Complete 2026 Guide
                    </Link>
                    <Link href="/blogs/ib-vs-a-levels-vs-cbse-global-universities" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      📚 IB vs A-Levels vs CBSE
                    </Link>
                    <Link href="/blogs/ib-vs-cbse-which-is-better-board-selection-india" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🎯 IB vs CBSE vs IGCSE
                    </Link>

                    <div className="px-3 pt-2.5 pb-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider border-t border-gray-100 mt-1.5">Essays, Postgrad & Career</div>
                    <Link href="/blogs/college-application-essay-guide" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      ✍️ US College Essay Guide
                    </Link>
                    <Link href="/blogs/ucas-personal-statement-guide-2026" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      📄 UCAS Personal Statement (2026 Format)
                    </Link>
                    <Link href="/blogs/masters-us-vs-uk-india" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🎓 Masters in US vs UK
                    </Link>
                    <Link href="/blogs/mba-admissions-2026-what-business-schools-want" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      💼 MBA Admissions: Beyond GMAT
                    </Link>
                    <Link href="/blogs/psychometric-test-career-guidance-students" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🧭 Psychometric Tests for Career
                    </Link>
                    <Link href="/blogs/top-boarding-schools-uk-indian-students" onClick={closeDropdowns} className="block px-3 py-1.5 text-xs text-gray-700 hover:bg-orange-50 hover:text-orange-500 font-medium rounded-md transition-colors">
                      🏫 Top UK Boarding Schools
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Book Link */}
            <Link 
              href="/book" 
              onClick={closeDropdowns}
              className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-[#E05A1B] bg-orange-50 hover:bg-orange-100 border border-orange-200/70 transition-colors whitespace-nowrap"
            >
              <span>📖</span> Our Book
            </Link>

          </nav>

          {/* Contact Us Button */}
          <div className="hidden lg:block shrink-0">
            <Link href="/contact" onClick={closeDropdowns}>
              <button className="bg-blue-500 hover:bg-blue-600 text-white text-xs lg:text-[13px] font-bold py-2 px-4 rounded-full shadow-sm hover:shadow transition-all">
                Contact Us
              </button>
            </Link>
          </div>

          {/* Hamburger Menu for Mobile */}
          <button
            aria-label="Toggle navigation menu"
            className="lg:hidden text-gray-700 focus:outline-none p-1.5 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden px-4 pb-5 pt-2 border-t border-gray-100 bg-white shadow-lg max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col gap-2.5 text-sm">
            <Link 
              className="hover:text-orange-400 font-bold py-1" 
              href="/" 
              onClick={closeDropdowns}
            >
              Home
            </Link>

            {/* Profile Building Dropdown for Mobile */}
            <div className="py-1">
              <button 
                onClick={() => toggleMobileSection('pb')}
                className="w-full flex items-center justify-between font-bold text-[#3B4CCA] hover:text-orange-400"
              >
                <span>Profile Building</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.pb ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.pb && (
                <div className="pl-4 mt-2 flex flex-col gap-2 text-xs">
                  <Link className="text-gray-900 font-bold hover:text-orange-400" href="/profile-building" onClick={closeDropdowns}>Overview</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/research-accelerator" onClick={closeDropdowns}>🔬 Research Accelerator</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/essay-accelerator" onClick={closeDropdowns}>✍️ Writing Accelerator</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/passion-project-accelerator" onClick={closeDropdowns}>🚀 Passion Project Accelerator</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/shadowship" onClick={closeDropdowns}>💼 Shadowship</Link>
                </div>
              )}
            </div>

            {/* Under Graduate Dropdown for Mobile */}
            <div className="py-1">
              <button 
                onClick={() => toggleMobileSection('ug')}
                className="w-full flex items-center justify-between font-bold text-[#3B4CCA] hover:text-orange-400"
              >
                <span>Undergrad</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.ug ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.ug && (
                <div className="pl-4 mt-2 flex flex-col gap-2 text-xs">
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/profile-building" onClick={closeDropdowns}>Profile Building</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/counselling" onClick={closeDropdowns}>College Counselling</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/performing-arts" onClick={closeDropdowns}>Performing & Fine Arts</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/sports-recruitment" onClick={closeDropdowns}>Sports Recruitment</Link>
                  <Link className="text-[#3B4CCA] font-semibold hover:text-orange-400" href="/admission" onClick={closeDropdowns}>Our Admits</Link>
                </div>
              )}
            </div>

            <Link className="hover:text-orange-400 font-bold text-[#3B4CCA] py-1" href="/masters-admissions" onClick={closeDropdowns}>
              Postgrad Admissions
            </Link>
            
            <Link className="hover:text-orange-400 font-bold text-[#3B4CCA] py-1" href="/job-readiness" onClick={closeDropdowns}>
              Job Readiness
            </Link>
            
            <Link className="hover:text-orange-400 font-bold py-1" href="/test-prep" onClick={closeDropdowns}>
              Test Prep
            </Link>

            {/* Study Dropdown for Mobile */}
            <div className="py-1">
              <button 
                onClick={() => toggleMobileSection('study')}
                className="w-full flex items-center justify-between font-bold text-gray-800 hover:text-orange-400"
              >
                <span>Study</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.study ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.study && (
                <div className="pl-4 mt-2 flex flex-col gap-2 text-xs">
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/study/us" onClick={closeDropdowns}>🇺🇸 USA</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada" onClick={closeDropdowns}>🇨🇦 Canada</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong" onClick={closeDropdowns}>🇭🇰 Hong Kong</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk" onClick={closeDropdowns}>🇬🇧 United Kingdom</Link>
                  <Link className="text-gray-700 font-medium hover:text-orange-400" href="/study/china" onClick={closeDropdowns}>🇨🇳 China</Link>

                  <div className="mt-1 pt-1 border-t border-gray-100">
                    <span className="block text-gray-500 font-semibold text-[11px] mb-1">Europe</span>
                    <div className="pl-2 flex flex-col gap-1">
                      <Link href="/study/germany" onClick={closeDropdowns} className="hover:text-orange-400">🇩🇪 Germany</Link>
                      <Link href="/study/france" onClick={closeDropdowns} className="hover:text-orange-400">🇫🇷 France</Link>
                      <Link href="/study/spain" onClick={closeDropdowns} className="hover:text-orange-400">🇪🇸 Spain</Link>
                      <Link href="/study/switzerland" onClick={closeDropdowns} className="hover:text-orange-400">🇨🇭 Switzerland</Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Blog Dropdown for Mobile */}
            <div className="py-1">
              <button 
                onClick={() => toggleMobileSection('blog')}
                className="w-full flex items-center justify-between font-bold text-gray-800 hover:text-orange-400"
              >
                <span>Blog</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.blog ? 'rotate-180' : ''}`} />
              </button>
              {mobileExpanded.blog && (
                <div className="pl-4 mt-2 flex flex-col gap-1.5 text-xs text-gray-700">
                  <Link className="hover:text-orange-400" href="/blogs/us-college-admissions-timeline-india" onClick={closeDropdowns}>🇺🇸 US Admissions Timeline</Link>
                  <Link className="hover:text-orange-400" href="/blogs/extracurriculars-for-ivy-league-admissions" onClick={closeDropdowns}>🏆 Extracurriculars for Ivy League</Link>
                  <Link className="hover:text-orange-400" href="/blogs/sat-vs-act-for-indian-students" onClick={closeDropdowns}>📝 SAT vs ACT Guide</Link>
                  <Link className="hover:text-orange-400" href="/blogs/college-application-essay-guide" onClick={closeDropdowns}>✍️ College Essay Guide</Link>
                  <Link className="hover:text-orange-400" href="/blogs/ucas-personal-statement-guide-2026" onClick={closeDropdowns}>📄 UCAS Personal Statement</Link>
                  <Link className="hover:text-orange-400" href="/blogs/uk-university-admissions-for-indian-students-guide" onClick={closeDropdowns}>🇬🇧 UK Admissions Guide</Link>
                  <Link className="hover:text-orange-400" href="/blogs/ib-vs-a-levels-vs-cbse-global-universities" onClick={closeDropdowns}>📚 IB vs A-Levels vs CBSE</Link>
                  <Link className="hover:text-orange-400" href="/blogs/masters-us-vs-uk-india" onClick={closeDropdowns}>🎓 Masters in US vs UK</Link>
                  <Link className="hover:text-orange-400" href="/blogs/mba-admissions-2026-what-business-schools-want" onClick={closeDropdowns}>💼 MBA Admissions: Beyond GMAT</Link>
                  <Link className="hover:text-orange-400" href="/blogs/psychometric-test-career-guidance-students" onClick={closeDropdowns}>🧭 Psychometric Test Guide</Link>
                  <Link className="hover:text-orange-400" href="/blogs/top-boarding-schools-uk-indian-students" onClick={closeDropdowns}>🏫 UK Boarding Schools</Link>
                </div> 
              )}
            </div>

            <Link 
              className="hover:text-orange-500 font-bold text-[#E05A1B] flex items-center gap-1.5 py-1" 
              href="/book"
              onClick={closeDropdowns}
            >
              <span>📖</span> Our Book
            </Link>

            <Link href="/contact" onClick={closeDropdowns}>
              <button className="mt-3 bg-blue-500 py-2 px-4 w-full rounded-full text-white font-bold shadow hover:bg-blue-600">
                Contact Us
              </button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
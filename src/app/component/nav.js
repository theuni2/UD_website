// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isDropdownOpen, setDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-3 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Hamburger Icon */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-6 relative">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//           <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//           <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setDropdownOpen(!isDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/usa">🇺🇸 Study in USA</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                     <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//     <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 {/* Europe Group */}
//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//               </div>
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           <nav className="flex flex-col gap-3 text-base">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//             <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//             <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

//             {/* Study Collapsible Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Study
//                 <ChevronDown className="w-4 h-4" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
//                     <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//     <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm">
//                     🇪🇺 Europe
//                   </summary>
//                   <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
//                     <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
//                     <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
//                     <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
//                              </div>
//                 </details>
//               </div>
//             </details>

//             <a href="/contact">
//               <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
//                 Contact Us
//               </button>
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isDropdownOpen, setDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-3 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Hamburger Icon */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-6 relative">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//           <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//           <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
          
//           {/* New Admits Link */}
//           <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admits">Our Admits</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setDropdownOpen(!isDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isDropdownOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/usa">🇺🇸 Study in USA</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 {/* Europe Group */}
//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           <nav className="flex flex-col gap-3 text-base">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//             <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//             <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
            
//             {/* New Mobile Admits Link */}
//             <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admits">Our Admits</a>

//             {/* Study Collapsible Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Study
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm list-none flex items-center gap-1">
//                     🇪🇺 Europe <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
//                   </summary>
//                   <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
//                     <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
//                     <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
//                     <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
//                   </div>
//                 </details>
//               </div>
//             </details>

//             <a href="/contact">
//               <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
//                 Contact Us
//               </button>
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }


// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isStudyOpen, setStudyOpen] = useState(false);
//   const [isBlogOpen, setBlogOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-3 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Hamburger Icon */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-6 relative">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//           <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//           <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
//           <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admission">Our Admits</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setStudyOpen(!isStudyOpen); setBlogOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isStudyOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/us">🇺🇸 Study in USA</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 {/* Europe Group */}
//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Blog Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setBlogOpen(!isBlogOpen); setStudyOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Blog <ChevronDown className="w-4 h-4" />
//             </button>

//             {isBlogOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india">IB vs CBSE vs IGCSE</a>
//                 {/* <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blog/admissions">🎓 Admissions Guides</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blog/student-life">🌍 Student Life</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blog/test-prep">📝 Test Prep Tips</a> */}
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           <nav className="flex flex-col gap-3 text-base">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//             <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//             <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
//             <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admission">Our Admits</a>

//             {/* Study Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Study
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm list-none flex items-center gap-1">
//                     🇪🇺 Europe <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
//                   </summary>
//                   <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
//                     <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
//                     <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
//                     <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
//                   </div>
//                 </details>
//               </div>
//             </details>

//             {/* Blog Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Blog
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india"> IB vs CBSE vs IGCSE</a>
//                {/* <a className="text-gray-700 font-medium hover:text-orange-400" href="/blog/admissions">🎓 Admissions Guides</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/blog/student-life">🌍 Student Life</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/blog/test-prep">📝 Test Prep Tips</a> */}
//               </div> 
//             </details>

//             <a href="/contact">
//               <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
//                 Contact Us
//               </button>
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isStudyOpen, setStudyOpen] = useState(false);
//   const [isPgOpen, setPgOpen] = useState(false); // State for PG Dropdown
//   const [isBlogOpen, setBlogOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-3 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Hamburger Icon */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-6 relative">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//           <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//           <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
//           <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admission">Our Admits</a>
//           <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/master_prep">PG Programs</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setStudyOpen(!isStudyOpen); setPgOpen(false); setBlogOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isStudyOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/us">🇺🇸 Study in USA</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 {/* Europe Group */}
//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>

    
//           {/* Blog Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setBlogOpen(!isBlogOpen); setStudyOpen(false); setPgOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Blog <ChevronDown className="w-4 h-4" />
//             </button>

//             {isBlogOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india">IB vs CBSE vs IGCSE</a>
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           <nav className="flex flex-col gap-3 text-base">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//             <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//             <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>
//             <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/admission">Our Admits</a>
//              <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/master_prep">PG Programs</a>

//             {/* Study Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Study
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm list-none flex items-center gap-1">
//                     🇪🇺 Europe <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
//                   </summary>
//                   <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
//                     <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
//                     <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
//                     <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
//                   </div>
//                 </details>
//               </div>
//             </details>

//             {/* PG Dropdown for Mobile (New) */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 PG
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/pg/mba">🎓 MBA Programs</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/pg/masters">🔬 Masters (MS/MA)</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/pg/phd">📝 PhD / Doctorate</a>
//               </div>
//             </details>

//             {/* Blog Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Blog
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india"> IB vs CBSE vs IGCSE</a>
//               </div> 
//             </details>

//             <a href="/contact">
//               <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
//                 Contact Us
//               </button>
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }


// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isUgOpen, setUgOpen] = useState(false); // State for Under Graduate Dropdown
//   const [isStudyOpen, setStudyOpen] = useState(false);
//   const [isBlogOpen, setBlogOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap p-4 items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-3 font-extrabold text-xl lg:text-2xl whitespace-nowrap"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Hamburger Icon */}
//         <button
//           className="md:hidden text-gray-700 focus:outline-none"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-4 lg:gap-6 relative">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>

//           {/* Under Graduate Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setUgOpen(!isUgOpen); setStudyOpen(false); setBlogOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1 text-[#3B4CCA]"
//             >
//               Under Graduate <ChevronDown className="w-4 h-4" />
//             </button>

//             {isUgOpen && (
//               <div className="absolute left-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/profile_building">Profile Building</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/counselling">College Counselling</a>
//                 <a className="block px-4 py-2 text-[#3B4CCA] hover:bg-orange-100 font-semibold" href="/admission">Our Admits</a>
//               </div>
//             )}
//           </div>

//           <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/master_prep">PG Programs</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setStudyOpen(!isStudyOpen); setUgOpen(false); setBlogOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isStudyOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/us">🇺🇸 Study in USA</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                 {/* Europe Group */}
//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                   <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Blog Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => { setBlogOpen(!isBlogOpen); setUgOpen(false); setStudyOpen(false); }}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Blog <ChevronDown className="w-4 h-4" />
//             </button>

//             {isBlogOpen && (
//               <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india">IB vs CBSE vs IGCSE</a>
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-4 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           <nav className="flex flex-col gap-3 text-base">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>

//             {/* Under Graduate Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1 text-[#3B4CCA]">
//                 Under Graduate
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/profile_building">Profile Building</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/counselling">College Counselling</a>
//                 <a className="text-[#3B4CCA] font-semibold hover:text-orange-400" href="/admission">Our Admits</a>
//               </div>
//             </details>

//             <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/master_prep">PG Programs</a>

//             {/* Study Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Study
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm list-none flex items-center gap-1">
//                     🇪🇺 Europe <ChevronDown className="w-3 h-3 transition-transform group-open:rotate-180" />
//                   </summary>
//                   <div className="pl-4 mt-1 flex flex-col gap-1 text-sm">
//                     <a href="/study/germany" className="hover:text-orange-400">🇩🇪 Germany</a>
//                     <a href="/study/france" className="hover:text-orange-400">🇫🇷 France</a>
//                     <a href="/study/spain" className="hover:text-orange-400">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="hover:text-orange-400">🇨🇭 Switzerland</a>
//                   </div>
//                 </details>
//               </div>
//             </details>

//             {/* Blog Dropdown for Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Blog
//                 <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india"> IB vs CBSE vs IGCSE</a>
//               </div> 
//             </details>

//             <a href="/contact">
//               <button className="mt-4 bg-blue-500 border py-2 px-4 w-full border-orange-400 rounded-full text-white font-bold shadow-md hover:bg-blue-600">
//                 Contact Us
//               </button>
//             </a>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }
// 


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
              <div className="absolute right-0 z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
                
            
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india">IB vs CBSE vs IGCSE</a>
                                                            <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/uk-university-admissions-for-indian-students-guide"> UK University Admissions for Indian Students</a>
                                            <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student"> Study Medicine in the UK as an Indian Student</a>

              </div>
            )}
          </div>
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
                Under Graduate
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/profile_building">Profile Building</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/counselling">College Counselling</a>
                <a className="text-[#3B4CCA] font-semibold hover:text-orange-400" href="/admission">Our Admits</a>
              </div>
            </details>

            <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/master_prep">PG Programs</a>
            <a className="hover:text-orange-400 font-bold text-[#3B4CCA]" href="/job-readiness">Job Readiness</a>
            <a className="hover:text-orange-400 font-bold" href="/academix_prep">Test Prep</a>


            {/* Study Dropdown for Mobile */}
            <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
                Study
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
                {/* <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a> */}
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
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/ib-vs-cbse-which-is-better-board-selection-india"> IB vs CBSE vs IGCSE</a>
                             <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student"> Study Medicine in the UK as an Indian Student</a>
                             <a className="text-gray-700 font-medium hover:text-orange-400" href="/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student"> Study Medicine in the UK as an Indian Student</a>

              </div> 
            </details>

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
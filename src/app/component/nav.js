'use client';

import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Nav() {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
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
        <nav className="hidden md:flex flex-wrap items-center text-base gap-6 relative">
          <a className="hover:text-orange-400 font-bold" href="/">Home</a>
          <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
          <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

          {/* Study Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!isDropdownOpen)}
              className="hover:text-orange-400 font-bold flex items-center gap-1"
            >
              Study <ChevronDown className="w-4 h-4" />
            </button>

            {isDropdownOpen && (
              <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/usa">🇺🇸 Study in USA</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
                <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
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

            {/* Study Collapsible Dropdown for Mobile */}
            <details className="group">
              <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
                Study
                <ChevronDown className="w-4 h-4" />
              </summary>
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/usa">🇺🇸 USA</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/canada">🇨🇦 Canada</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/hongkong">🇭🇰 Hong Kong</a>
                <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/singapore">🇸🇬 Singapore</a>
                    <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
    <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

                <details className="group mt-1">
                  <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm">
                    🇪🇺 Europe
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


//psychometric
//




// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isStudyDropdownOpen, setStudyDropdownOpen] = useState(false);
//   const [isBoardingDropdownOpen, setBoardingDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container  mx-auto  flex flex-wrap p-2  items-center justify-between">
//         {/* Logo Section */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-1 font-extrabold text-2xl"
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
//           <a className="hover:text-orange-400 font-bold" href="/counselling">Career Streams </a>
          

//           {/* Boarding Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setBoardingDropdownOpen(!isBoardingDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Boarding School <ChevronDown className="w-4 h-4" />
//             </button>

//             {isBoardingDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-60 border border-gray-200">
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/singapore">🇸🇬 Singapore</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/uk">🇬🇧 United Kingdom</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/switzerland">🇨🇭 Switzerland</a>
//                 {/* <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boarding/switzerland">🇨🇭 Switzerland</a>
//                 <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boarding/germany">🇩🇪 Germany</a> */}
//               </div>
//             )}
//           </div>
// <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Preparation</a>
//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setStudyDropdownOpen(!isStudyDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isStudyDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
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

//             {/* Boarding Dropdown - Mobile */}
//             <details className="group">
//               <summary className="cursor-pointer hover:text-orange-400 font-bold list-none flex items-center gap-1">
//                 Boarding School
//                 <ChevronDown className="w-4 h-4" />
//               </summary>
//               <div className="pl-4 mt-2 flex flex-col gap-2">
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/boardingschool/singapore">🇸🇬 Singapore</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/boardingschool/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/boardingschool/switzerland">🇨🇭 Switzerland</a>

//                 {/* <a className="text-gray-700 font-medium hover:text-orange-400" href="/boarding/switzerland">🇨🇭 Switzerland</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/boarding/germany">🇩🇪 Germany</a> */}
//               </div>
//             </details>
//             <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Preparation</a>

//             {/* Study Dropdown - Mobile */}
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
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/uk">🇬🇧 United Kingdom</a>
//                 <a className="text-gray-700 font-medium hover:text-orange-400" href="/study/china">🇨🇳 China</a>

//                 <details className="group mt-1">
//                   <summary className="cursor-pointer text-gray-700 font-semibold hover:text-orange-400 text-sm">
//                     🇪🇺 Europe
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
//   const [isStudyDropdownOpen, setStudyDropdownOpen] = useState(false);
//   const [isBoardingDropdownOpen, setBoardingDropdownOpen] = useState(false);
//   const [isCareerDropdownOpen, setCareerDropdownOpen] = useState(false);
//   const [isSummerDropdownOpen, setSummerDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex items-center justify-between p-2">
//         {/* Logo */}
//         <a className="flex items-center" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//         </a>

//         {/* Desktop Nav + Button */}
//         <div className="hidden md:flex items-center justify-between flex-1 ml-10">
//           {/* Main Nav */}
//           <nav className="flex flex-wrap items-center text-base gap-6">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//             <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//             <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

//             {/* Summer Program Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setSummerDropdownOpen(!isSummerDropdownOpen)}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Summer Program <ChevronDown className="w-4 h-4" />
//               </button>

//               {isSummerDropdownOpen && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                   {[
//                     ['Digital Marketing', '/summer/digital-marketing'],
//                     ['Entrepreneurship', '/summer/entrepreneurship'],
//                     ['Interview Skills', '/summer/interview-skills'],
//                     ['Leadership Skills', '/summer/leadership-skills'],
//                     ['Creative Problem Solving', '/summer/creative-problem-solving'],
//                   ].map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Career Streams Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setCareerDropdownOpen(!isCareerDropdownOpen)}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Career Streams <ChevronDown className="w-4 h-4" />
//               </button>

//               {isCareerDropdownOpen && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                   {[
//                     ['Medical', '/career/medical'],
//                     ['Engineering', '/career/engineering'],
//                     ['Artificial Intelligence', '/career/ai'],
//                     ['Cyber Security', '/career/cybersecurity'],
//                     ['Information Technology', '/career/it'],
//                     ['Data Science', '/career/ds'],
//                     ['Machine Learning', '/career/ml'],
//                     ['Mathematics', '/career/maths'],
//                     ['Economics', '/career/economics'],
//                     ['Business Management', '/career/business_management'],
//                   ].map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Boarding Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setBoardingDropdownOpen(!isBoardingDropdownOpen)}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Boarding School <ChevronDown className="w-4 h-4" />
//               </button>

//               {isBoardingDropdownOpen && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-60 border border-gray-200">
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/singapore">🇸🇬 Singapore</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/uk">🇬🇧 United Kingdom</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/boardingschool/switzerland">🇨🇭 Switzerland</a>
//                 </div>
//               )}
//             </div>

//             <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Preparation</a>

//             {/* Study Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setStudyDropdownOpen(!isStudyDropdownOpen)}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Study <ChevronDown className="w-4 h-4" />
//               </button>

//               {isStudyDropdownOpen && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/usa">🇺🇸 Study in USA</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/canada">🇨🇦 Study in Canada</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/hongkong">🇭🇰 Study in Hong Kong</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/singapore">🇸🇬 Study in Singapore</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/uk">🇬🇧 Study in United Kingdom</a>
//                   <a className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium" href="/study/china">🇨🇳 Study in China</a>

//                   <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                     <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                     <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/germany">🇩🇪 Germany</a>
//                     <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/france">🇫🇷 France</a>
//                     <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/spain">🇪🇸 Spain</a>
//                     <a className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1" href="/study/switzerland">🇨🇭 Switzerland</a>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </nav>

//           {/* Contact Button (aligned in same row) */}
//           <a href="/contact" className="ml-6">
//             <button className="bg-blue-500 border py-2 px-5 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>

//         {/* Hamburger for Mobile */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>
//     </header>
//   );
// }





// 'use client';

// // import { useState } from 'react';'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [openDropdown, setOpenDropdown] = useState(null); // Track which dropdown is open
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const toggleDropdown = (name) => {
//     setOpenDropdown((prev) => (prev === name ? null : name));
//   };

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex items-center justify-between p-2">
//         {/* Logo */}
//         <a className="flex title-font font-medium items-center text-gray-900" href="/">
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-1 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Desktop Nav */}
//         <div className="hidden md:flex items-center justify-between flex-1 ml-10">
//           <nav className="flex flex-wrap items-center text-base gap-6">
//             <a className="hover:text-orange-400 font-bold" href="/">Home</a>

//             {/* Services Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => toggleDropdown('services')}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Services <ChevronDown className="w-4 h-4" />
//               </button>

//               {openDropdown === 'services' && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                   {[
//                     ['Profile Building', '/profile_building'],
//                     ['College Counselling', '/counselling'],
//                     ['Test Preparation', '/test-prep'],
//                     ['Psychometric Assessment', '/psychometric'],
//                   ].map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>


//   {/* Study Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => toggleDropdown('study')}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Study <ChevronDown className="w-4 h-4" />
//               </button>

//               {openDropdown === 'study' && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                   <a href="/study/us" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇺🇸 Study in USA</a>
//                   <a href="/study/canada" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇦 Study in Canada</a>
//                   <a href="/study/hongkong" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇭🇰 Study in Hong Kong</a>
//                   <a href="/study/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Study in Singapore</a>
//                   <a href="/study/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 Study in United Kingdom</a>
//                   <a href="/study/china" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇳 Study in China</a>

//                   <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                     <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                     <a href="/study/germany" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇩🇪 Germany</a>
//                     <a href="/study/france" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇫🇷 France</a>
//                     <a href="/study/spain" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇪🇸 Spain</a>
//                     <a href="/study/switzerland" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇨🇭 Switzerland</a>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </nav>


//             {/* Career Streams Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => toggleDropdown('career')}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Career Streams <ChevronDown className="w-4 h-4" />
//               </button>

//               {openDropdown === 'career' && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                   {[
//                     ['Medical', '/career/medical'],
//                     ['Engineering', '/career/engineering'],
//                     ['Artificial Intelligence', '/career/ai'],
//                     ['Cyber Security', '/career/cybersecurity'],
//                     ['Information Technology', '/career/it'],
//                     ['Data Science', '/career/ds'],
//                     ['Machine Learning', '/career/ml'],
//                     ['Mathematics', '/career/maths'],
//                     ['Economics', '/career/economics'],
//                     ['Business Management', '/career/business_management'],
//                   ].map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Boarding Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => toggleDropdown('boarding')}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Boarding School <ChevronDown className="w-4 h-4" />
//               </button>

//               {openDropdown === 'boarding' && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-60 border border-gray-200">
//                   <a href="/boardingschool/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Singapore</a>
//                   <a href="/boardingschool/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 United Kingdom</a>
//                   <a href="/boardingschool/switzerland" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇭 Switzerland</a>
//                 </div>
//               )}
//             </div>

          

//             {/* Summer Program Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => toggleDropdown('summer')}
//                 className="hover:text-orange-400 font-bold flex items-center gap-1"
//               >
//                 Summer Program <ChevronDown className="w-4 h-4" />
//               </button>

//               {openDropdown === 'summer' && (
//                 <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                   {[
//                     ['Entrepreneurship', '/summer_pro/entrepreneur'],
//                     ['Interview Preparation', '/summer_pro/interview'],
//                     ['Digital Marketing', '/summer_pro/digital_marketing'],
//                     ['Leadership Skills', '/summer_pro/leadership'],
//                     ['Creative Problem Solving', '/summer_pro/creative_problem_solving'],
//                   ].map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>
//           {/* Contact Button */}
//           <a href="/contact" className="ml-6">
//             <button className="bg-blue-500 border py-2 px-5 hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>

//         {/* Hamburger for Mobile */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>
//     </header>
//   );
// }





// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [isStudyDropdownOpen, setStudyDropdownOpen] = useState(false);
//   const [isBoardingDropdownOpen, setBoardingDropdownOpen] = useState(false);
//   const [isCareerDropdownOpen, setCareerDropdownOpen] = useState(false);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50">
//       <div className="container mx-auto flex flex-wrap items-center justify-between py-3 px-6 md:px-12 lg:px-16">
//         {/* Logo Section */}
//         <a
//           className="flex title-font font-medium items-center text-gray-900 space-x-2"
//           href="/"
//         >
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 text-white p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="font-extrabold text-2xl"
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
//           {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
//         </button>

//         {/* Desktop Nav */}
//         <nav className="hidden md:flex flex-wrap items-center text-base gap-8 lg:gap-10 relative ml-12">
//           <a className="hover:text-orange-400 font-bold" href="/">Home</a>
//           <a className="hover:text-orange-400 font-bold" href="/profile_building">Profile Building</a>
//           <a className="hover:text-orange-400 font-bold" href="/counselling">College Counselling</a>

//           {/* Career Streams Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setCareerDropdownOpen(!isCareerDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Career Streams <ChevronDown className="w-4 h-4" />
//             </button>

//             {isCareerDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-64 border border-gray-200">
//                 <a href="/career/medical" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Medical</a>
//                 <a href="/career/engineering" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Engineering</a>
//                 <a href="/career/artificial-intelligence" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Artificial Intelligence</a>
//                 <a href="/career/cyber-security" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Cyber Security</a>
//                 <a href="/career/information-technology" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Information Technology</a>
//                 <a href="/career/data-science" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Data Science</a>
//                 <a href="/career/machine-learning" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Machine Learning</a>
//                 <a href="/career/mathematics" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Mathematics</a>
//                 <a href="/career/economics" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Economics</a>
//                 <a href="/career/business-management" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">Business Management</a>
//               </div>
//             )}
//           </div>

//           {/* Boarding Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setBoardingDropdownOpen(!isBoardingDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Boarding School <ChevronDown className="w-4 h-4" />
//             </button>

//             {isBoardingDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-60 border border-gray-200">
//                 <a href="/boardingschool/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Singapore</a>
//                 <a href="/boardingschool/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 United Kingdom</a>
//               </div>
//             )}
//           </div>

//           <a className="hover:text-orange-400 font-bold" href="/test-prep">Test Preparation</a>

//           {/* Study Dropdown */}
//           <div className="relative">
//             <button
//               onClick={() => setStudyDropdownOpen(!isStudyDropdownOpen)}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>

//             {isStudyDropdownOpen && (
//               <div className="absolute z-50 mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a href="/study/usa" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇺🇸 Study in USA</a>
//                 <a href="/study/canada" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇦 Study in Canada</a>
//                 <a href="/study/hongkong" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇭🇰 Study in Hong Kong</a>
//                 <a href="/study/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Study in Singapore</a>
//                 <a href="/study/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 Study in United Kingdom</a>
//                 <a href="/study/china" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇳 Study in China</a>

//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">Europe</span>
//                   <a href="/study/germany" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇩🇪 Germany</a>
//                   <a href="/study/france" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇫🇷 France</a>
//                   <a href="/study/spain" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇪🇸 Spain</a>
//                   <a href="/study/switzerland" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>
//         </nav>

//         {/* Contact Us Button */}
//         <div className="hidden md:block ml-10">
//           <a href="/contact">
//             <button className="bg-blue-500 border py-2 px-6 focus:outline-none hover:bg-blue-600 border-orange-400 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden px-6 pb-4">
//           {/* (Your existing mobile nav remains unchanged) */}
//         </div>
//       )}
//     </header>
//   );
// }



// 'use client';

// import { useState } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';

// export default function Nav() {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const toggleDropdown = (name) => {
//     setOpenDropdown((prev) => (prev === name ? null : name));
//   };

//   const closeAll = () => {
//     setOpenDropdown(null);
//     setMobileMenuOpen(false);
//   };

//   return (
//     <header className="text-gray-600 body-font border-b-2 border-b-gray-200 bg-gray-50 sticky top-0 z-50">
//       <div className="container mx-auto flex items-center justify-between p-3">
//         {/* Logo */}
//         <a
//           href="/"
//           onClick={closeAll}
//           className="flex title-font font-medium items-center text-gray-900"
//         >
//           <img
//             src="/images/logo.png"
//             alt="logo"
//             className="w-12 h-12 p-1 bg-gray-300 border-orange-400 border rounded-full"
//           />
//           <span
//             className="ml-2 font-extrabold text-2xl"
//             style={{ fontFamily: '"Times New Roman","Times","serif"' }}
//           >
//             Uni Discovery
//           </span>
//         </a>

//         {/* Desktop Menu */}
//         <nav className="hidden md:flex items-center gap-6 ml-10">
//           <a href="/" className="hover:text-orange-400 font-bold">
//             Home
//           </a>

//           {/* Services */}
//           <div className="relative">
//             <button
//               onClick={() => toggleDropdown('services')}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Services <ChevronDown className="w-4 h-4" />
//             </button>
//             {openDropdown === 'services' && (
//               <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                 {[
//                   ['Profile Building', '/profile_building'],
//                   ['College Counselling', '/counselling'],
//                   ['Test Preparation', '/test-prep'],
//                   ['Psychometric Assessment', '/psychometric'],
//                   ['Essay, SOP, LOR', '/essay'],
//                   ['Interview Preparation', '/summer_pro/interview'],
//                 ].map(([label, href]) => (
//                   <a
//                     key={href}
//                     href={href}
//                     className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                   >
//                     {label}
//                   </a>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Study */}
//           <div className="relative">
//             <button
//               onClick={() => toggleDropdown('study')}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Study <ChevronDown className="w-4 h-4" />
//             </button>
//             {openDropdown === 'study' && (
//               <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-60 border border-gray-200">
//                 <a href="/study/us" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇺🇸 USA</a>
//                 <a href="/study/canada" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇦 Canada</a>
//                 <a href="/study/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 UK</a>
//                 <a href="/study/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Singapore</a>
//                 <a href="/study/hongkong" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇭🇰 Hong Kong</a>
//                 <a href="/study/china" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇳 China</a>

//                 <div className="px-4 pt-2 border-t border-gray-200 mt-1">
//                   <span className="block text-gray-500 text-sm font-semibold mb-1">
//                     Europe
//                   </span>
//                   <a href="/study/germany" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇩🇪 Germany</a>
//                   <a href="/study/france" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇫🇷 France</a>
//                   <a href="/study/spain" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇪🇸 Spain</a>
//                   <a href="/study/switzerland" className="block text-gray-700 hover:text-orange-400 font-medium text-sm py-1">🇨🇭 Switzerland</a>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Career Streams */}
//           <div className="relative">
//             <button
//               onClick={() => toggleDropdown('career')}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Career Streams <ChevronDown className="w-4 h-4" />
//             </button>
//             {openDropdown === 'career' && (
//               <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                 {[
//                   ['Medical', '/career/medical'],
//                   ['Engineering', '/career/engineering'],
//                   ['Artificial Intelligence', '/career/ai'],
//                   ['Cyber Security', '/career/cybersecurity'],
//                   ['Information Technology', '/career/it'],
//                   ['Data Science', '/career/ds'],
//                   ['Machine Learning', '/career/ml'],
//                   ['Mathematics', '/career/maths'],
//                   ['Economics', '/career/economics'],
//                   ['Business Management', '/career/business_management'],
//                 ].map(([label, href]) => (
//                   <a
//                     key={href}
//                     href={href}
//                     className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                   >
//                     {label}
//                   </a>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Boarding */}
//           <div className="relative">
//             <button
//               onClick={() => toggleDropdown('boarding')}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Boarding School <ChevronDown className="w-4 h-4" />
//             </button>
//             {openDropdown === 'boarding' && (
//               <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-56 border border-gray-200">
//                 <a href="/boardingschool/singapore" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇸🇬 Singapore</a>
//                 <a href="/boardingschool/uk" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇬🇧 United Kingdom</a>
//                 <a href="/boardingschool/switzerland" className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium">🇨🇭 Switzerland</a>
//               </div>
//             )}
//           </div>

//           {/* Summer Program */}
//           {/* <div className="relative">
//             <button
//               onClick={() => toggleDropdown('summer')}
//               className="hover:text-orange-400 font-bold flex items-center gap-1"
//             >
//               Summer Program <ChevronDown className="w-4 h-4" />
//             </button>
//             {openDropdown === 'summer' && (
//               <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-72 border border-gray-200">
//                 {[
//                   ['Entrepreneurship', '/summer_pro/entrepreneur'],
//                   ['Interview Preparation', '/summer_pro/interview'],
//                   ['Digital Marketing', '/summer_pro/digital_marketing'],
//                   ['Leadership Skills', '/summer_pro/leadership'],
//                   ['Creative Problem Solving', '/summer_pro/creative_problem_solving'],
//                 ].map(([label, href]) => (
//                   <a
//                     key={href}
//                     href={href}
//                     className="block px-4 py-2 text-gray-700 hover:bg-orange-100 font-medium"
//                   >
//                     {label}
//                   </a>
//                 ))}
//               </div>
//             )}
//           </div> */}

//            <a href="/summer_pro" className="hover:text-orange-400 font-bold">
//             Summer Program
//           </a>

//           {/* Contact */}
//           <a href="/contact">
//             <button className="bg-blue-500 py-2 px-5 hover:bg-blue-600 rounded-full text-white font-bold shadow-lg">
//               Contact Us
//             </button>
//           </a>
//         </nav>

//         {/* Mobile Hamburger */}
//         <button
//           className="md:hidden text-gray-700"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {/* Mobile Dropdown Menu */}
//       {isMobileMenuOpen && (
//         <div className="md:hidden bg-white border-t border-gray-200 p-4 space-y-2 animate-slideDown">
//           <a
//             href="/"
//             className="block font-semibold text-gray-700 hover:text-orange-400"
//             onClick={closeAll}
//           >
//             Home
//           </a>
//           <a
//             href="/summer_pro"
//             className="block font-semibold text-gray-700 hover:text-orange-400"
//             onClick={closeAll}
//           >
//             Summer Program
//           </a>

//           {/* Collapsible Sections */}
//           {[
//             ['Services', 'services', [
//               ['Profile Building', '/profile_building'],
//               ['College Counselling', '/counselling'],
//               ['Test Preparation', '/test-prep'],
//               ['Psychometric Assessment', '/psychometric'],
//               ['Essay, SOP, LOR', '/essay'],
//               ['Interview Preparation', '/summer_pro/interview'],
//             ]],
//             ['Study', 'study', [
//               ['Study in USA', '/study/us'],
//               ['Study in Canada', '/study/canada'],
//               ['Study in UK', '/study/uk'],
//             ]],
//             ['Career Streams', 'career', [
//               ['Medical', '/career/medical'],
//               ['Engineering', '/career/engineering'],
//               ['AI', '/career/ai'],
//             ]],
//             ['Boarding School', 'boarding', [
//               ['Singapore', '/boardingschool/singapore'],
//               ['UK', '/boardingschool/uk'],
//             ]],
//             ,
//           ].map(([title, key, links]) => (
//             <div key={key}>
//               <button
//                 onClick={() => toggleDropdown(key)}
//                 className="w-full flex justify-between items-center font-semibold text-gray-700 hover:text-orange-400"
//               >
//                 {title}
//                 <ChevronDown
//                   className={`w-4 h-4 transform transition-transform ${
//                     openDropdown === key ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>

//               {openDropdown === key && (
//                 <div className="ml-4 mt-2 space-y-1 animate-slideDown">
//                   {links.map(([label, href]) => (
//                     <a
//                       key={href}
//                       href={href}
//                       className="block text-gray-600 hover:text-orange-400"
//                       onClick={closeAll}
//                     >
//                       {label}
//                     </a>
//                   ))}
//                 </div>
//               )}
//             </div>
//           ))}

//           <a
//             href="/contact"
//             className="block text-center bg-blue-500 text-white font-bold py-2 rounded-full mt-4"
//             onClick={closeAll}
//           >
//             Contact Us
//           </a>
//         </div>
//       )}
//     </header>
//   );
// }

// 'use client';

// import { useState, useEffect } from 'react';
// import { Menu, X, ChevronDown } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Nav() {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const menuItems = [
//     {
//       title: 'Services',
//       key: 'services',
//       links: [
//         ['Profile Building', '/profile_building'],
//         ['College Counselling', '/counselling'],
//         ['Test Preparation', '/test-prep'],
//         ['Essay, SOP, LOR', '/essay'],
//         ['Interview Prep', '/summer_pro/interview'],
//       ],
//     },
//     {
//       title: 'Study Abroad',
//       key: 'study',
//       links: [
//         ['🇺🇸 USA', '/study/us'],
//         ['🇬🇧 UK', '/study/uk'],
//         ['🇨🇦 Canada', '/study/canada'],
//         ['🇪🇺 Europe', '/study/germany'],
//       ],
//     },
//   ];

//   return (
//     <header
//       className={`fixed top-0 w-full z-50 transition-all duration-500 ${
//         scrolled 
//           ? 'py-3 bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm' 
//           : 'py-5 bg-transparent'
//       }`}
//     >
//       <div className="container mx-auto flex items-center justify-between px-8">
        
//         {/* Logo with subtle hover lift */}
//         <motion.a
//           href="/"
//           whileHover={{ y: -1 }}
//           className="flex items-center gap-3 group"
//         >
//           <div className="relative overflow-hidden rounded-full ring-1 ring-gray-200 group-hover:ring-orange-400 transition-all">
//             <img src="/images/logo.png" alt="logo" className="w-10 h-10 object-contain p-1" />
//           </div>
//           <span className="font-serif text-xl tracking-widest text-gray-900 uppercase font-light">
//             Uni Discovery
//           </span>
//         </motion.a>

//         {/* Desktop Navigation */}
//         <nav className="hidden lg:flex items-center gap-10">
//           <NavLink href="/">Home</NavLink>

//           {menuItems.map((item) => (
//             <div 
//               key={item.key} 
//               className="relative"
//               onMouseEnter={() => setOpenDropdown(item.key)}
//               onMouseLeave={() => setOpenDropdown(null)}
//             >
//               <button className="flex items-center gap-1.5 text-[13px] font-bold tracking-widest uppercase text-gray-600 hover:text-orange-500 transition-colors">
//                 {item.title} 
//                 <motion.div
//                   animate={{ rotate: openDropdown === item.key ? 180 : 0 }}
//                   transition={{ duration: 0.3 }}
//                 >
//                   <ChevronDown className="w-3.5 h-3.5" />
//                 </motion.div>
//               </button>

//               <AnimatePresence>
//                 {openDropdown === item.key && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10, scale: 0.98 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: 10, scale: 0.98 }}
//                     transition={{ duration: 0.2, ease: "easeOut" }}
//                     className="absolute left-0 mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden"
//                   >
//                     <div className="p-2">
//                       {item.links.map(([label, href]) => (
//                         <a
//                           key={href}
//                           href={href}
//                           className="block px-4 py-3 text-[14px] text-gray-600 hover:bg-orange-50 hover:text-orange-600 rounded-xl transition-all font-medium"
//                         >
//                           {label}
//                         </a>
//                       ))}
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           ))}

//           <NavLink href="/summer_pro">Summer Program</NavLink>

//           <motion.a 
//             href="/contact"
//             whileHover={{ scale: 1.03 }}
//             whileTap={{ scale: 0.97 }}
//           >
//             <button className="bg-gray-900 text-white text-[12px] tracking-[0.15em] font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-all shadow-xl shadow-gray-200">
//               CONTACT US
//             </button>
//           </motion.a>
//         </nav>

//         {/* Mobile Toggle */}
//         <button className="lg:hidden" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
//           {isMobileMenuOpen ? <X className="text-gray-900" /> : <Menu className="text-gray-900" />}
//         </button>
//       </div>

//       {/* Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ x: '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: '100%' }}
//             transition={{ type: 'spring', damping: 25, stiffness: 200 }}
//             className="fixed inset-0 bg-white z-[60] flex flex-col p-10 lg:hidden"
//           >
//             <button className="self-end mb-10" onClick={() => setMobileMenuOpen(false)}>
//               <X size={32} />
//             </button>
//             <div className="flex flex-col gap-8">
//               <a href="/" className="text-4xl font-serif">Home</a>
//               <a href="/services" className="text-4xl font-serif">Services</a>
//               <a href="/summer_pro" className="text-4xl font-serif">Summer Program</a>
//               <a href="/contact" className="text-orange-500 text-4xl font-serif">Contact</a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

// // Sub-component for desktop links to keep code clean
// function NavLink({ href, children }) {
//   return (
//     <a 
//       href={href} 
//       className="relative text-[13px] font-bold tracking-widest uppercase text-gray-600 hover:text-orange-500 transition-colors group"
//     >
//       {children}
//       <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-orange-400 transition-all duration-300 group-hover:w-full" />
//     </a>
//   );
// }


// 'use client';

// import { useState, useEffect } from 'react';
// import { Menu, X, ChevronDown, GraduationCap, BookOpen, MessageSquare, Award } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Nav() {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const menuItems = [
//     {
//       title: 'Mentorship',
//       key: 'services',
//       links: [
//         { label: 'Profile Building', href: '/profile_building', icon: <Award size={16} /> },
//         { label: 'College Counselling', href: '/counselling', icon: <GraduationCap size={16} /> },
//         { label: 'Test Preparation', href: '/test-prep', icon: <BookOpen size={16} /> },
//         { label: 'Essay & SOP', href: '/essay', icon: <MessageSquare size={16} /> },
//       ],
//     },
//     {
//       title: 'Destinations',
//       key: 'study',
//       links: [
//         { label: 'USA Admissions', href: '/study/us', icon: '🇺🇸' },
//         { label: 'UK & Oxbridge', href: '/study/uk', icon: '🇬🇧' },
//         { label: 'Canada', href: '/study/canada', icon: '🇨🇦' },
//         { label: 'Europe', href: '/study/germany', icon: '🇪🇺' },
//       ],
//     },
//   ];

//   // Logic: Always keep text dark (gray-900) because the hero background is light.
//   const headerStyles = scrolled 
//     ? 'py-3 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm' 
//     : 'py-6 bg-transparent';
  
//   const textStyles = 'text-gray-900'; 

//   return (
//     <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${headerStyles}`}>
//       <div className="container mx-auto flex items-center justify-between px-8">
        
//         {/* Logo Section */}
//         <motion.a
//           href="/"
//           whileHover={{ scale: 1.02 }}
//           className="flex items-center gap-3 group"
//         >
//           <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#3B4CCA] to-[#6A0DAD] p-[2px]">
//             <div className="bg-white rounded-[6px] p-1">
//               <img src="/images/logo.png" alt="logo" className="w-8 h-8 object-contain" />
//             </div>
//           </div>
//           <div className="flex flex-col">
//             <span className={`text-lg leading-none font-black tracking-tighter uppercase ${textStyles}`}>
//               Uni Discovery
//             </span>
//           </div>
//         </motion.a>

//         {/* Desktop Navigation */}
//         <nav className="hidden lg:flex items-center gap-8">
//           <NavLink href="/" scrolled={scrolled}>Home</NavLink>

//           {menuItems.map((item) => (
//             <div 
//               key={item.key} 
//               className="relative"
//               onMouseEnter={() => setOpenDropdown(item.key)}
//               onMouseLeave={() => setOpenDropdown(null)}
//             >
//               <button className={`flex items-center gap-1.5 text-[11px] font-black tracking-[0.15em] uppercase transition-colors hover:text-[#3B4CCA] ${textStyles}`}>
//                 {item.title} 
//                 <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${openDropdown === item.key ? 'rotate-180' : ''}`} />
//               </button>

//               <AnimatePresence>
//                 {openDropdown === item.key && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 15 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 15 }}
//                     className="absolute left-1/2 -translate-x-1/2 mt-4 w-72 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden p-2"
//                   >
//                     {item.links.map((link) => (
//                       <a
//                         key={link.href}
//                         href={link.href}
//                         className="flex items-center gap-3 px-4 py-3 text-[13px] text-gray-700 hover:bg-indigo-50 hover:text-[#3B4CCA] rounded-xl transition-all font-bold"
//                       >
//                         <span className="text-indigo-600">{link.icon}</span>
//                         {link.label}
//                       </a>
//                     ))}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           ))}

//           <NavLink href="/summer_pro" scrolled={scrolled}>Summer Residency</NavLink>

//           <motion.a 
//             href="/contact"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <button className={`${scrolled ? 'bg-[#3B4CCA] text-white shadow-lg' : 'bg-[#3B4CCA] text-white shadow-md'} text-[10px] tracking-[0.2em] font-black px-7 py-3 rounded-full transition-all`}>
//               GET COUNSELLED
//             </button>
//           </motion.a>
//         </nav>

//         {/* Mobile Toggle */}
//         <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
//           {isMobileMenuOpen ? <X className={textStyles} /> : <Menu className={textStyles} />}
//         </button>
//       </div>

//       {/* Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, scale: 1.1 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 1.1 }}
//             className="fixed inset-0 bg-white z-[60] flex flex-col p-8 lg:hidden"
//           >
//             <div className="flex justify-between items-center mb-12">
//                <span className="font-black tracking-tighter text-2xl text-gray-900 uppercase">Uni Discovery</span>
//                <button onClick={() => setMobileMenuOpen(false)}><X size={32} className="text-gray-900" /></button>
//             </div>
//             <div className="flex flex-col gap-6">
//               {['Home', 'Services', 'Summer Residency', 'Contact'].map((item) => (
//                 <a key={item} href="#" className="text-4xl font-bold text-gray-900 hover:text-[#3B4CCA] transition-colors lowercase tracking-tighter">
//                   {item}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

// function NavLink({ href, children, scrolled }) {
//   return (
//     <a 
//       href={href} 
//       // Force text-gray-900 for visibility
//       className="relative text-[11px] font-black tracking-[0.15em] uppercase transition-colors hover:text-[#3B4CCA] group text-gray-900"
//     >
//       {children}
//       <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] transition-all duration-300 group-hover:w-full" />
//     </a>
//   );
// }


// 'use client';

// import { useState, useEffect } from 'react';
// import {
//   Menu,
//   X,
//   ChevronDown,
//   GraduationCap,
//   BookOpen,
//   MessageSquare,
//   Award,
// } from 'lucide-react';

// import { motion, AnimatePresence } from 'framer-motion';

// export default function Nav() {
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 20);

//     window.addEventListener('scroll', handleScroll);

//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const menuItems = [
//     {
//       title: 'Mentorship',
//       key: 'services',
//       links: [
//         {
//           label: 'Profile Building',
//           href: '/profile_building',
//           icon: <Award size={16} />,
//         },
//         {
//           label: 'College Counselling',
//           href: '/counselling',
//           icon: <GraduationCap size={16} />,
//         },
//         {
//           label: 'Test Preparation',
//           href: '/test-prep',
//           icon: <BookOpen size={16} />,
//         },
//         {
//           label: 'Essay & SOP',
//           href: '/essay',
//           icon: <MessageSquare size={16} />,
//         },
//       ],
//     },

//     {
//       title: 'Destinations',
//       key: 'study',
//       links: [
//         {
//           label: 'USA Admissions',
//           href: '/study/us',
//           icon: '🇺🇸',
//         },
//         {
//           label: 'UK & Oxbridge',
//           href: '/study/uk',
//           icon: '🇬🇧',
//         },
//         {
//           label: 'Canada',
//           href: '/study/canada',
//           icon: '🇨🇦',
//         },
//         {
//           label: 'Europe',
//           href: '/study/germany',
//           icon: '🇪🇺',
//         },
//       ],
//     },
//   ];

//   /* Navbar Background */
//   const headerStyles = scrolled
//     ? 'py-3 bg-white/90 backdrop-blur-xl border-b border-white/20 shadow-lg'
//     : 'py-6 bg-transparent';

//   return (
//     <header
//       className={`fixed top-0 w-full z-50 transition-all duration-500 ${headerStyles}`}
//     >
//       <div className="container mx-auto flex items-center justify-between px-8">

//         {/* Logo */}
//         <motion.a
//           href="/"
//           whileHover={{ scale: 1.02 }}
//           className="flex items-center gap-3 group"
//         >
//           <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#3B4CCA] to-[#6A0DAD] p-[2px] shadow-lg">
//             <div className="bg-white rounded-[10px] p-1.5">
//               <img
//                 src="/images/logo.png"
//                 alt="logo"
//                 className="w-8 h-8 object-contain"
//               />
//             </div>
//           </div>

//           <div className="flex flex-col">
//             <span
//               className={`text-lg leading-none font-black tracking-tighter uppercase transition-all duration-300 ${
//                 scrolled
//                   ? 'text-gray-900'
//                   : 'text-white drop-shadow-xl'
//               }`}
//             >
//               Uni Discovery
//             </span>
//           </div>
//         </motion.a>

//         {/* Desktop Navigation */}
//         <nav className="hidden lg:flex items-center gap-8">

//           <NavLink href="/" scrolled={scrolled}>
//             Home
//           </NavLink>

//           {menuItems.map((item) => (
//             <div
//               key={item.key}
//               className="relative"
//               onMouseEnter={() => setOpenDropdown(item.key)}
//               onMouseLeave={() => setOpenDropdown(null)}
//             >
//               <button
//                 className={`flex items-center gap-1.5 text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300 ${
//                   scrolled
//                     ? 'text-gray-900 hover:text-[#8B5CF6]'
//                     : 'text-white hover:text-purple-300 drop-shadow-lg'
//                 }`}
//               >
//                 {item.title}

//                 <ChevronDown
//                   className={`w-3 h-3 transition-transform duration-300 ${
//                     openDropdown === item.key ? 'rotate-180' : ''
//                   }`}
//                 />
//               </button>

//               <AnimatePresence>
//                 {openDropdown === item.key && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 15 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 15 }}
//                     transition={{ duration: 0.2 }}
//                     className="absolute left-1/2 -translate-x-1/2 mt-4 w-72 bg-white/95 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl overflow-hidden p-3"
//                   >
//                     {item.links.map((link) => (
//                       <a
//                         key={link.href}
//                         href={link.href}
//                         className="flex items-center gap-3 px-4 py-4 text-[13px] text-gray-700 hover:bg-indigo-50 hover:text-[#3B4CCA] rounded-2xl transition-all font-bold"
//                       >
//                         <span className="text-indigo-600">
//                           {link.icon}
//                         </span>

//                         {link.label}
//                       </a>
//                     ))}
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           ))}

//           <NavLink href="/summer_pro" scrolled={scrolled}>
//             Summer Residency
//           </NavLink>

//           {/* CTA Button */}
//           <motion.a
//             href="/contact"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             <button
//               className={`text-[10px] tracking-[0.2em] font-black px-7 py-3 rounded-full transition-all duration-300 ${
//                 scrolled
//                   ? 'bg-[#3B4CCA] text-white shadow-xl'
//                   : 'bg-white text-black shadow-2xl hover:bg-gray-100'
//               }`}
//             >
//               GET COUNSELLED
//             </button>
//           </motion.a>
//         </nav>

//         {/* Mobile Menu Toggle */}
//         <button
//           className="lg:hidden p-2 transition-colors duration-300"
//           onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {isMobileMenuOpen ? (
//             <X
//               className={`${
//                 scrolled ? 'text-gray-900' : 'text-white'
//               }`}
//             />
//           ) : (
//             <Menu
//               className={`${
//                 scrolled ? 'text-gray-900' : 'text-white'
//               }`}
//             />
//           )}
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, scale: 1.05 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 1.05 }}
//             transition={{ duration: 0.25 }}
//             className="fixed inset-0 bg-[#050816] z-[60] flex flex-col p-8 lg:hidden"
//           >
//             {/* Top */}
//             <div className="flex justify-between items-center mb-16">
//               <span className="font-black tracking-tighter text-2xl text-white uppercase">
//                 Uni Discovery
//               </span>

//               <button onClick={() => setMobileMenuOpen(false)}>
//                 <X size={32} className="text-white" />
//               </button>
//             </div>

//             {/* Mobile Links */}
//             <div className="flex flex-col gap-8">
//               {[
//                 { label: 'Home', href: '/' },
//                 { label: 'Mentorship', href: '/profile_building' },
//                 { label: 'Destinations', href: '/study/us' },
//                 { label: 'Summer Residency', href: '/summer_pro' },
//                 { label: 'Contact', href: '/contact' },
//               ].map((item) => (
//                 <a
//                   key={item.label}
//                   href={item.href}
//                   className="text-4xl font-black text-white hover:text-[#8B5CF6] transition-colors tracking-tighter"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </div>

//             {/* Mobile CTA */}
//             <div className="mt-auto">
//               <a href="/contact">
//                 <button className="w-full bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white py-4 rounded-2xl font-black tracking-[0.15em] text-sm shadow-2xl">
//                   GET COUNSELLED
//                 </button>
//               </a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }

// /* NavLink */
// function NavLink({ href, children, scrolled }) {
//   return (
//     <a
//       href={href}
//       className={`relative text-[11px] font-black tracking-[0.15em] uppercase transition-all duration-300 group ${
//         scrolled
//           ? 'text-gray-900 hover:text-[#8B5CF6]'
//           : 'text-white hover:text-purple-300 drop-shadow-lg'
//       }`}
//     >
//       {children}

//       <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] transition-all duration-300 group-hover:w-full" />
//     </a>
//   );
// }
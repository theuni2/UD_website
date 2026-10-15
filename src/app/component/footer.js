import React from 'react'

export default function Footer() {
  return (
    <div className='text-gray-600 body-font border-t border-t-gray-200 bg-gray-50'>
      <footer className="text-gray-600">
        <div className="container px-5 py-16 mx-auto flex md:items-center lg:items-start md:flex-row md:flex-nowrap flex-wrap flex-col">
          
          {/* Left Column: Branding, Contact Info & WhatsApp Communities */}
          <div className="w-80 flex-shrink-0 md:mx-0 mx-auto text-center md:text-left">
            <img 
              src='/images/footerlogo.png' 
              alt="footer logo" 
              className='h-24 w-auto object-contain mx-auto md:mx-0 mb-4'
            />
            
            <ul className="list-none p-0 m-0 text-sm">
              <li className="flex items-center justify-center md:justify-start gap-2 font-bold">
                <img src="/images/location.png" alt="Location" className="w-6 h-6 flex-shrink-0" />
                Golf Links, New Delhi, 110003
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 font-bold my-3">
                <img src="/images/email_icon.png" alt="Email" className="w-6 h-6 flex-shrink-0" />
                info@theunidiscovery.com
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2 font-bold mb-6">
                <img src="/images/phone.png" alt="Phone" className="w-6 h-6 flex-shrink-0" />
                +91 8146768347
              </li>
            </ul>

            {/* Beautiful WhatsApp Communities */}
            <div className="flex flex-col gap-3 w-full max-w-[280px] mx-auto md:mx-0 mt-4">
              <a 
                href="https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-center gap-2.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                <svg fill="currentColor" className="w-4 h-4 transition-transform group-hover:scale-110" viewBox="0 0 32 32">
                  <path d="M16.002 2.001c-7.74 0-14 6.26-14 14 0 2.48.645 4.93 1.87 7.08L2 30l6.99-1.83c2.04 1.12 4.33 1.71 6.75 1.71 7.74 0 14-6.26 14-14s-6.26-14-14-14zm0 25.45c-2.18 0-4.32-.6-6.18-1.74l-.44-.27-4.15 1.09 1.11-4.03-.29-.46c-1.16-1.84-1.78-3.96-1.78-6.11 0-6.29 5.12-11.41 11.41-11.41 6.29 0 11.41 5.12 11.41 11.41s-5.12 11.41-11.41 11.41zm6.39-8.56c-.35-.17-2.04-1.01-2.36-1.12-.31-.11-.54-.17-.76.17s-.87 1.12-1.06 1.35c-.2.23-.39.25-.73.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41s-.02-.54.15-.71c.15-.15.35-.39.52-.59.17-.2.23-.35.35-.58.11-.23.06-.43-.03-.6-.08-.17-.76-1.84-1.04-2.51-.27-.65-.55-.56-.76-.57-.2-.01-.43-.01-.66-.01s-.6.09-.91.43c-.31.34-1.2 1.17-1.2 2.84s1.23 3.29 1.41 3.52c.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.71.82.26 1.56.22 2.14.13.65-.1 2.04-.83 2.33-1.63.29-.79.29-1.47.2-1.63-.08-.15-.31-.23-.66-.4z"/>
                </svg>
                Join Undergrad WhatsApp Community
              </a>
              
              <a 
                href="https://chat.whatsapp.com/BXyEP4bur015xDPD25n8ps" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-center gap-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                <svg fill="currentColor" className="w-4 h-4 transition-transform group-hover:scale-110" viewBox="0 0 32 32">
                  <path d="M16.002 2.001c-7.74 0-14 6.26-14 14 0 2.48.645 4.93 1.87 7.08L2 30l6.99-1.83c2.04 1.12 4.33 1.71 6.75 1.71 7.74 0 14-6.26 14-14s-6.26-14-14-14zm0 25.45c-2.18 0-4.32-.6-6.18-1.74l-.44-.27-4.15 1.09 1.11-4.03-.29-.46c-1.16-1.84-1.78-3.96-1.78-6.11 0-6.29 5.12-11.41 11.41-11.41 6.29 0 11.41 5.12 11.41 11.41s-5.12 11.41-11.41 11.41zm6.39-8.56c-.35-.17-2.04-1.01-2.36-1.12-.31-.11-.54-.17-.76.17s-.87 1.12-1.06 1.35c-.2.23-.39.25-.73.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41s-.02-.54.15-.71c.15-.15.35-.39.52-.59.17-.2.23-.35.35-.58.11-.23.06-.43-.03-.6-.08-.17-.76-1.84-1.04-2.51-.27-.65-.55-.56-.76-.57-.2-.01-.43-.01-.66-.01s-.6.09-.91.43c-.31.34-1.2 1.17-1.2 2.84s1.23 3.29 1.41 3.52c.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.71.82.26 1.56.22 2.14.13.65-.1 2.04-.83 2.33-1.63.29-.79.29-1.47.2-1.63-.08-.15-.31-.23-.66-.4z"/>
                </svg>
                Join Postgrad WhatsApp Community
              </a>
            </div>
          </div>
          
          {/* Right Columns: All Navigation Links */}
          <div className="flex-grow flex flex-wrap md:pl-12 -mb-10 md:mt-0 mt-12 md:text-left text-center leading-relaxed text-gray-500">
            
            {/* Under Graduate Links */}
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font text-gray-900 tracking-widest text-sm mb-4 font-bold uppercase">Undergrad</h2>
              <nav className="list-none mb-10 flex flex-col gap-2">
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/counselling'>College Counselling</a>
                </li>

                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/profile-building'>Profile Building</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/research-accelerator'>Research Accelerator</a>
                </li>
                <li>
                  <a className="text-[#3B4CCA] hover:text-orange-400 font-semibold transition-colors" href='/admission'>Our Admits</a>
                </li>
              </nav>
            </div>

            {/* Post Graduate Links */}
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font text-gray-900 tracking-widest text-sm mb-4 font-bold uppercase">Post Graduate</h2>
              <nav className="list-none mb-10 flex flex-col gap-2">
                <li>
                  <a className="text-[#3B4CCA] hover:text-orange-400 font-semibold transition-colors" href='/masters-admissions'>Masters & MBA Admissions</a>
                </li>
                <li>
                  <a className="text-[#3B4CCA] hover:text-orange-400 font-semibold transition-colors" href='/job-readiness'>Job Readiness</a>
                </li>
              </nav>
            </div>
            
            {/* Study Abroad Links */}
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font text-gray-900 tracking-widest text-sm mb-4 font-bold uppercase">Study Abroad</h2>
              <nav className="list-none mb-10 flex flex-col gap-1.5 text-sm">
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/us'>🇺🇸 USA</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/canada'>🇨🇦 Canada</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/uk'>🇬🇧 United Kingdom</a></li>
                {/* <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/singapore'>🇸🇬 Singapore</a></li> */}
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/hongkong'>🇭🇰 Hong Kong</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors" href='/study/china'>🇨🇳 China</a></li>
                <li className="pt-1 text-gray-400 font-semibold text-xs border-t border-gray-200 mt-1">EUROPE</li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors text-xs" href='/study/germany'>🇩🇪 Germany</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors text-xs" href='/study/france'>🇫🇷 France</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors text-xs" href='/study/spain'>🇪🇸 Spain</a></li>
                <li><a className="text-gray-600 hover:text-orange-400 transition-colors text-xs" href='/study/switzerland'>🇨🇭 Switzerland</a></li>
              </nav>
            </div>

            {/* Resources & Support */}
            <div className="lg:w-1/4 md:w-1/2 w-full px-4">
              <h2 className="title-font text-gray-900 tracking-widest text-sm mb-4 font-bold uppercase">Resources & Blog</h2>
              <nav className="list-none mb-10 flex flex-col gap-2">
                <li>
                  <a className="text-[#E05A1B] font-bold hover:text-orange-600 transition-colors flex items-center gap-1" href='/book'>📖 Our Book (Amazon)</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/blogs/us-college-admissions-timeline-india'>US Admissions Timeline</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/blogs/sat-vs-act-for-indian-students'>SAT vs ACT Guide</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/blogs/college-application-essay-guide'>College Essay Guide</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/blogs/ib-vs-cbse-which-is-better-board-selection-india'>IB vs CBSE vs IGCSE</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/faq'>FAQs</a>
                </li>
                <li>
                  <a className="text-gray-600 hover:text-orange-400 transition-colors" href='/contact'>Contact Us</a>
                </li>
              </nav>
            </div>

          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="bg-gray-400">
          <div className="container mx-auto py-4 px-5 flex flex-wrap flex-col sm:flex-row items-center">
            <p className="text-gray-50 text-sm text-center sm:text-left">© 2026 Uni Discovery</p>
            <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
              <a href="https://chat.whatsapp.com/EAKODY0LEBm0hc8qSnoNFL" target="_blank" rel="noreferrer" className="ml-3 text-gray-50 hover:text-emerald-200 transition-colors" aria-label="WhatsApp">
                <svg fill="currentColor" className="w-5 h-5" viewBox="0 0 32 32">
                  <path d="M16.002 2.001c-7.74 0-14 6.26-14 14 0 2.48.645 4.93 1.87 7.08L2 30l6.99-1.83c2.04 1.12 4.33 1.71 6.75 1.71 7.74 0 14-6.26 14-14s-6.26-14-14-14zm0 25.45c-2.18 0-4.32-.6-6.18-1.74l-.44-.27-4.15 1.09 1.11-4.03-.29-.46c-1.16-1.84-1.78-3.96-1.78-6.11 0-6.29 5.12-11.41 11.41-11.41 6.29 0 11.41 5.12 11.41 11.41s-5.12 11.41-11.41 11.41zm6.39-8.56c-.35-.17-2.04-1.01-2.36-1.12-.31-.11-.54-.17-.76.17s-.87 1.12-1.06 1.35c-.2.23-.39.25-.73.08-.35-.17-1.47-.54-2.8-1.72-1.03-.92-1.73-2.06-1.93-2.41s-.02-.54.15-.71c.15-.15.35-.39.52-.59.17-.2.23-.35.35-.58.11-.23.06-.43-.03-.6-.08-.17-.76-1.84-1.04-2.51-.27-.65-.55-.56-.76-.57-.2-.01-.43-.01-.66-.01s-.6.09-.91.43c-.31.34-1.2 1.17-1.2 2.84s1.23 3.29 1.41 3.52c.17.23 2.42 3.7 5.87 5.19.82.35 1.46.56 1.96.71.82.26 1.56.22 2.14.13.65-.1 2.04-.83 2.33-1.63.29-.79.29-1.47.2-1.63-.08-.15-.31-.23-.66-.4z"/>
                </svg>
              </a>
              <a className="ml-3 text-gray-50 hover:text-pink-200 transition-colors" href='https://www.instagram.com/theunidiscovery/' aria-label="Instagram">
                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
                </svg>
              </a>
              <a className="ml-3 text-gray-50 hover:text-blue-200 transition-colors" href='https://www.linkedin.com/company/88430357/' aria-label="LinkedIn">
                <svg fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-5 h-5" viewBox="0 0 24 24">
                  <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                  <circle cx="4" cy="4" r="2" stroke="none"></circle>
                </svg>
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
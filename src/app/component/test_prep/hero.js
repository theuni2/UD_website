
// "use client";

// import { motion } from "framer-motion";
// import Link from 'next/link';
// import { Trophy, Star, Sparkles, Plus, FileText, Download } from 'lucide-react';

// export default function LuxuryHero() {
//   return (
//     <section className="relative min-h-[95vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-white">
      
//       {/* 1. LUXURY LAYERED BACKGROUND */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
//         {/* Layer 1: Brand Gradients (The Glow) */}
//         <div 
//           className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-[0.18] z-0"
//           style={{ backgroundColor: '#0056b3' }}
//         />
//         <div 
//           className="absolute bottom-[5%] right-[0%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-[0.22] z-0"
//           style={{ backgroundColor: '#FACC15' }} 
//         />

//         {/* Layer 2: White Overlay Mask with subtle Glass Blur */}
//         <div className="absolute inset-0 z-[5] bg-white/60 backdrop-blur-[2px]" />

//         {/* Layer 3: The Textured Image (Force-Visible) */}
//         <div 
//           className="absolute inset-0 z-10 opacity-[0.08] mix-blend-multiply" 
//           style={{ 
//             backgroundImage: 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600")',
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             filter: 'grayscale(100%) contrast(110%) brightness(0.9)'
//           }}
//         />
//       </div>

//       <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-20">
        
//         {/* 2. FLOATING BADGES (Framer Motion) */}
//         <motion.div 
//           animate={{ y: [0, -15, 0] }}
//           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-10 right-[15%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
//         >
//           <div className="bg-[#0056b3] p-2.5 rounded-2xl"><Trophy className="w-5 h-5 text-white" /></div>
//           <div>
//             <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Proven Results</p>
//             <p className="text-sm font-black text-gray-900">120+ Success Stories</p>
//           </div>
//         </motion.div>

//         <motion.div 
//           animate={{ y: [0, 15, 0] }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
//           className="absolute bottom-[25%] left-[5%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
//         >
//           <div className="bg-[#FACC15] p-2.5 rounded-2xl"><Star className="w-5 h-5 text-black" /></div>
//           <div>
//             <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Experience</p>
//             <p className="text-sm font-black text-gray-900">10+ Years Expertise</p>
//           </div>
//         </motion.div>

//         <div className="text-center relative z-20">
//           {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.25em] uppercase bg-blue-50 text-[#0056b3] mb-10 border border-blue-100"
//           >
//             <Sparkles className="w-3.5 h-3.5" /> A Specialized Test-Prep Division 
//           </motion.div>

//           {/* Heading */}
//           <motion.h1 
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-6xl lg:text-[96px] font-black tracking-tighter text-gray-900 leading-[0.9] mb-10"
//           >
//             We train harder so <br />
//             <span className="text-[#0056b3] bg-gradient-to-r from-[#0056b3] to-blue-400 bg-clip-text text-transparent">exam day</span> feels effortless. 
//           </motion.h1>

//           {/* Subtext */}
//           <motion.p 
//              initial={{ opacity: 0 }}
//              animate={{ opacity: 1 }}
//              transition={{ delay: 0.4 }}
//              className="max-w-2xl mx-auto text-lg lg:text-xl text-gray-500 font-medium leading-relaxed mb-14"
//           >
//             Niche preparation with expert mentoring for <span className="text-gray-900 font-bold underline decoration-[#0056b3]/20 underline-offset-8">AP, IB and IGCSE</span> 
//           </motion.p>



//           {/* CTAs */}
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.6 }}
//             className="flex flex-col sm:flex-row items-center justify-center gap-6"
//           >
//             <Link 
//               href="/contact" 
//               className="group px-14 py-5 bg-[#0056b3] text-white font-black rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,86,179,0.4)] hover:bg-black transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Book Free Demo 
//             </Link>

//             {/* UPDATED: Download Brochure Button */}
//       <a 
//   href="/AcademiX.pdf" 
//   download="AcademiX_Brochure_2026.pdf"
//   className="group flex items-center gap-3 px-14 py-5 bg-white text-gray-900 font-black rounded-2xl border-2 border-gray-100 hover:border-gray-900 transition-all shadow-sm active:scale-95 cursor-pointer"
// >
//   <FileText className="w-5 h-5 text-[#0056b3]" />
//   <span>Download Brochure</span>
//   <Download className="w-4 h-4 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all" />
// </a>
//           </motion.div>

//           {/* Authority Logos */}
//           <motion.div 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="mt-28"
//           >
//             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-12">
//               Our Specialized Divisions 
//             </p>
//             <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-30 hover:opacity-100 transition-opacity duration-700">
//               {['LSAT', 'UCAT', 'LNAT', 'OLYMPIADS', 'IB', 'APs'].map((logo) => (
//                 <span key={logo} className="text-2xl font-black tracking-tighter text-slate-900 hover:text-[#0056b3] cursor-default transition-colors">
//                   {logo}
//                 </span>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }



// "use client";

// import { motion } from "framer-motion";
// import Link from 'next/link';
// import { Trophy, Star, Sparkles, Plus } from 'lucide-react';

// export default function LuxuryHero() {
//   return (
//     <section className="relative min-h-[95vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-white">
      
//       {/* 1. LUXURY LAYERED BACKGROUND */}
//       <div className="absolute inset-0 z-0 pointer-events-none">
//         {/* Layer 1: Brand Gradients (The Glow) */}
//         <div 
//           className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-[0.18] z-0"
//           style={{ backgroundColor: '#0056b3' }}
//         />
//         <div 
//           className="absolute bottom-[5%] right-[0%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-[0.22] z-0"
//           style={{ backgroundColor: '#FACC15' }} 
//         />

//         {/* Layer 2: White Overlay Mask with subtle Glass Blur */}
//         <div className="absolute inset-0 z-[5] bg-white/60 backdrop-blur-[2px]" />

//         {/* Layer 3: The Textured Image (Force-Visible) */}
//         <div 
//           className="absolute inset-0 z-10 opacity-[0.08] mix-blend-multiply" 
//           style={{ 
//             backgroundImage: 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600")',
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             filter: 'grayscale(100%) contrast(110%) brightness(0.9)'
//           }}
//         />
//       </div>

//       <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-20">
        
//         {/* 2. FLOATING BADGES (Framer Motion) */}
//         <motion.div 
//           animate={{ y: [0, -15, 0] }}
//           transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//           className="absolute -top-10 right-[15%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
//         >
//           <div className="bg-[#0056b3] p-2.5 rounded-2xl"><Trophy className="w-5 h-5 text-white" /></div>
//           <div>
//             <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Proven Results</p>
//             <p className="text-sm font-black text-gray-900">120+ Success Stories</p>
//           </div>
//         </motion.div>

//         <motion.div 
//           animate={{ y: [0, 15, 0] }}
//           transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
//           className="absolute bottom-[25%] left-[5%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
//         >
//           <div className="bg-[#FACC15] p-2.5 rounded-2xl"><Star className="w-5 h-5 text-black" /></div>
//           <div>
//             <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Experience</p>
//             <p className="text-sm font-black text-gray-900">10+ Years Expertise</p>
//           </div>
//         </motion.div>

//         <div className="text-center relative z-20">
//           {/* Badge */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.25em] uppercase bg-blue-50 text-[#0056b3] mb-10 border border-blue-100"
//           >
//             <Sparkles className="w-3.5 h-3.5" /> A Specialized Test-Prep Division 
//           </motion.div>

//           {/* Heading */}
//           <motion.h1 
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-6xl lg:text-[96px] font-black tracking-tighter text-gray-900 leading-[0.9] mb-14"
//           >
//             We train harder so <br />
//             <span className="text-[#0056b3] bg-gradient-to-r from-[#0056b3] to-blue-400 bg-clip-text text-transparent">exam day</span> feels effortless. 
//           </motion.h1>

//           {/* CTAs */}
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.6 }}
//             className="flex flex-col sm:flex-row items-center justify-center gap-6"
//           >
//             <Link 
//               href="/contact" 
//               className="group px-14 py-5 bg-[#0056b3] text-white font-black rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,86,179,0.4)] hover:bg-black transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2"
//             >
//               <Plus className="w-4 h-4" /> Book Free Demo 
//             </Link>
//           </motion.div>

//           {/* Authority Logos */}
//           <motion.div 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="mt-28"
//           >
//             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-12">
//               Our Specialized Divisions 
//             </p>
//             <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-30 hover:opacity-100 transition-opacity duration-700">
//               {['LSAT', 'UCAT', 'LNAT', 'OLYMPIADS', 'IB', 'APs'].map((logo) => (
//                 <span key={logo} className="text-2xl font-black tracking-tighter text-slate-900 hover:text-[#0056b3] cursor-default transition-colors">
//                   {logo}
//                 </span>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import Link from 'next/link';
import Image from 'next/image';
import { Trophy, Star, Sparkles, Plus } from 'lucide-react';

export default function LuxuryHero() {
  return (
    <section className="relative min-h-[95vh] flex flex-col items-center justify-center pt-24 pb-20 overflow-hidden bg-white">
      
      {/* 1. LUXURY LAYERED BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Layer 1: Brand Gradients (The Glow) */}
        <div 
          className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[140px] opacity-[0.18] z-0"
          style={{ backgroundColor: '#0056b3' }}
        />
        <div 
          className="absolute bottom-[5%] right-[0%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-[0.22] z-0"
          style={{ backgroundColor: '#FACC15' }} 
        />

        {/* Layer 2: White Overlay Mask with subtle Glass Blur */}
        <div className="absolute inset-0 z-[5] bg-white/60 backdrop-blur-[2px]" />

        {/* Layer 3: The Textured Image (Force-Visible) */}
        <div 
          className="absolute inset-0 z-10 opacity-[0.08] mix-blend-multiply" 
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(100%) contrast(110%) brightness(0.9)'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-20 flex flex-col items-center">
        
        {/* TOP BRANDING: AcademiX by Uni Discovery */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-2 mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 bg-slate-50/80 backdrop-blur-sm px-6 py-3 rounded-2xl border border-slate-100/80 shadow-sm">
            {/* Replace src string with your actual uploaded logo path asset */}
            <div className="relative w-8 h-8 object-contain">
              <Image 
                src="/images/logo_test.png" 
                alt="AcademiX Logo" 
                fill
                priority
                className="object-contain"
              />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-lg font-black tracking-tight text-gray-900 leading-none">
                AcademiX
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                by Uni Discovery
              </span>
            </div>
          </div>
        </motion.div>

        {/* 2. FLOATING BADGES (Framer Motion) */}
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-24 right-[10%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
        >
          <div className="bg-[#0056b3] p-2.5 rounded-2xl"><Trophy className="w-5 h-5 text-white" /></div>
          <div>
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Proven Results</p>
            <p className="text-sm font-black text-gray-900">120+ Success Stories</p>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[25%] left-[5%] hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100"
        >
          <div className="bg-[#FACC15] p-2.5 rounded-2xl"><Star className="w-5 h-5 text-black" /></div>
          <div>
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Experience</p>
            <p className="text-sm font-black text-gray-900">10+ Years Expertise</p>
          </div>
        </motion.div>

        <div className="text-center relative z-20 w-full">
          {/* Main Context Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.25em] uppercase bg-blue-50 text-[#0056b3] mb-10 border border-blue-100"
          >
            <Sparkles className="w-3.5 h-3.5" /> Elite Test-Prep for Niche Exams
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-[96px] font-black tracking-tighter text-gray-900 leading-[0.95] lg:leading-[0.9] mb-14"
          >
            We train harder so <br className="hidden md:block" />
            <span className="text-[#0056b3] bg-gradient-to-r from-[#0056b3] to-blue-400 bg-clip-text text-transparent">exam day</span> feels effortless. 
          </motion.h1>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              href="/contact" 
              className="group px-14 py-5 bg-[#0056b3] text-white font-black rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,86,179,0.4)] hover:bg-black transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Book Free Demo 
            </Link>
          </motion.div>

          {/* Authority Logos */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-24 sm:mt-28"
          >
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300 mb-12">
              Our Specialized Divisions 
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10 opacity-30 hover:opacity-100 transition-opacity duration-700">
              {['LSAT', 'UCAT', 'LNAT', 'OLYMPIADS', 'IB', 'APs'].map((logo) => (
                <span key={logo} className="text-2xl font-black tracking-tighter text-slate-900 hover:text-[#0056b3] cursor-default transition-colors">
                  {logo}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
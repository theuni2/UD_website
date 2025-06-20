import React from "react";
import '../patnership.css'


const glowPulseStyle = {
  animation: 'glowPulse 2.5s ease-in-out infinite',
  '@keyframes glowPulse': {
    '0%, 100%': { boxShadow: '0 0 8px 0 rgba(106, 13, 173, 0.6)' },
    '50%': { boxShadow: '0 0 20px 6px rgba(106, 13, 173, 0.9)' },
  },
};

export default function Divsecond() {
  return (
    <div>
      <div className="text-2xl text-center bg-gradient-to-br from-blue-200 via-white to-blue-100 py-24 px-10 font-sans text-black">
        <p className=" font-semibold ">
          Uni Discovery empowers you to navigate the realms of career
          exploration, skill development, and intellectual growth. Unleash your
          potential, cultivate your passions, and build a profile that reflects
          the multifaceted individual you are becoming.
        </p>
        
 <div className="flex justify-center my-6">
  <a href='/contact'>
 
  
      <button
      style={glowPulseStyle}
      className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-2 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110"
    >
      Book a 1:1 Session
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 ml-2"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </button>
</a>
   
        </div>

      </div>
    </div>
  );
}

'use client'

import React, { useState } from "react";
import Image from "next/image";
// Remove the curly braces entirely
import Nav from './component/nav';
import Slider from './component/slider';
import Hero from "./component/hero";
import Wwer from "./component/wwer";
import Founder from "./component/founder";
import Ourservice from "./component/ourservice";
import SignatureProgramsSection from "./component/SignatureProgramsSection";
import Patnership from "./component/patnership";
import Coreteam from "./component/coreteam";
import Stats from "./component/stats";
import College from "./component/college";
import Footer from "./component/footer";
import WallOfLove from "./component/walloflove";
import LeadPopup from "./component/leadpopup";
import ProgramsAndContinents from './component/programandcontient'



export default function Home() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState("undergrad");
  return (
    <div className="bg-white">
      <Nav/>
      <main>
        <Hero/>
        <ProgramsAndContinents/>
        <Wwer/>
        <Founder/>
        <Ourservice/>
        <SignatureProgramsSection/>
        <College/>
        <Coreteam/>
        <Stats/>
        <Patnership/>
        <WallOfLove/>
        <LeadPopup 
          isOpen={popupOpen} 
          onClose={() => setPopupOpen(false)} 
          level={selectedLevel} 
        />
      </main>
      <Footer/>
    </div>
  );
}

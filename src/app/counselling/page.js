import React from 'react'
import Nav from '../component/nav'
import Country from '../component/college_counselling/country';
import Footer from "../component/footer";
import FeatureCard from '../component/college_counselling/featured';
import Div from '../component/college_counselling/div';


// import Nav from '../component/nav'

import Hero from '../component/college_counselling/hero'
import StepFlow from '../component/college_counselling/process';


export const metadata = {
  title: "Global University Admissions Counselling | Ivy League, US & UK Specialist",
  description: "Comprehensive 1:1 college admissions counselling for students targeting top Ivy League, US, UK, and global universities. Profile positioning, Common App essays, and strategic university selection.",
  keywords: [
    "global university admissions counselling",
    "college admissions consultant",
    "Ivy League college counselling",
    "US UK university admissions guidance",
    "study abroad counselling",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/counselling",
  },
};

export default function Page() {
  return (
    <div>
        <Nav/>
        <Hero/>
        <Country/>
        <FeatureCard/>
        <StepFlow/>
        <Div/>
        <Footer/>
    </div>
  )
}

import React from 'react'
import Nav from '../component/nav'
import Country from '../component/college_counselling/country';
import Footer from "../component/footer";
import FeatureCard from '../component/college_counselling/featured';
import Div from '../component/college_counselling/div';


// import Nav from '../component/nav'

import Hero from '../component/college_counselling/hero'
import StepFlow from '../component/college_counselling/process';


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

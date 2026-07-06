import React from 'react'
import Hero from '../component/test_prep/hero';
import Tutors from '../component/test_prep/mentor';
import Programs from '../component/test_prep/programData';
import Success from '../component/test_prep/success';
import LuxuryWhyUs from '../component/test_prep/whyus';
import WhyRequired from '../component/test_prep/why';
import Nav from '../component/nav';
import Footer from '../component/footer';

export default function Page() {
  return (
    <div>
        <Nav/>
<Hero/>
<WhyRequired/>
<LuxuryWhyUs/>
{/* <Programs/> */}
<Tutors/>
<Success/>
<Footer/>
    </div>
  )
}

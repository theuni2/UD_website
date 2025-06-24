import React from 'react'
import Nav from '../component/landing_page/nav'
import Footer from '../component/footer'
import Form from '../component/landing_page/form'
import Country from '../component/college_counselling/country'
// import Hero from '../component/landing_page/hero'
import ExpertCounselingSection from '../component/landing_page/hero'

export default function Page() {
  return (
    <div>
        <Nav/>
        <ExpertCounselingSection/>
        <Country/>
        <Form/>
        <Footer/>
    </div>
  )
}

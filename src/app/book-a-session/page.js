import React from 'react'
import Nav from '../component/nav'
import Footer from '../component/footer'
import Form from '../component/landing_page/form'
// import Hero from '../component/landing_page/hero'
import ExpertCounselingSection from '../component/landing_page/hero'

export default function Page() {
  return (
    <div>
        <Nav/>
        <ExpertCounselingSection/>
        <Form/>
        <Footer/>
    </div>
  )
}

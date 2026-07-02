import React from 'react'
import Navbar from '../component/nav'
import Footer from '../component/footer';
import MastersHero from '../component/masters/hero';
import MastersProfileEvaluator from '../component/masters/profilecal'
import MastersNarrativeComparison from '../component/masters/portfolio'
import MastersTimeline from '../component/masters/timeline';
import FinancialRoadmap from '../component/masters/finanace';
import PlacementGrid from '../component/masters/testimonial';
import FaqForm from '../component/masters/faq'
import AdmitsSection from '../component/masters/admit'

export default function Page() {
  return (
    <div>
        <Navbar/>
        <MastersHero/>
        <MastersProfileEvaluator/>
        <AdmitsSection/>
        <MastersNarrativeComparison/>
        <MastersTimeline/>
        {/* <FinancialRoadmap/> */}
        <PlacementGrid/>
        <FaqForm/>
        <Footer/>

    </div>
  )
}

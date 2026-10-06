'use client';

import React from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';
import ResearchHero from '@/app/component/research/ResearchHero';
import WhyResearchSection from '@/app/component/research/WhyResearchSection';
import ThreePAdvantage from '@/app/component/research/threepadvantage';
import ResearchOutcomes from '@/app/component/research/outcome';
import ProfessorsTimelineSection from '@/app/component/research/upcoming';

export default function ResearchAcceleratorPage() {
  return (
    <div className="scroll-smooth bg-white min-h-screen">
      <Nav />
      <ResearchHero />
      <section id="why-research">
        <WhyResearchSection />
      </section>
      <ThreePAdvantage />
      <ResearchOutcomes />
      <ProfessorsTimelineSection />
      <Footer />
    </div>
  );
}

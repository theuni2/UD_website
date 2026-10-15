'use client';

import React from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';
import ResearchHero from '@/app/component/research/ResearchHero';
import WhyResearchSection from '@/app/component/research/WhyResearchSection';
import ValueProposition from '@/app/component/research/ValueProposition';
import ThreePAdvantage from '@/app/component/research/threepadvantage';
import Mentors from '@/app/component/research/Mentors';
import StudentPublicationsSection from '@/app/component/research/activity';
import ResearchOutcomes from '@/app/component/research/outcome';
import ProfessorsTimelineSection from '@/app/component/research/upcoming';
import JournalMarquee from '../component/research/journal';
import WhyResearch from '../component/research/WhyResearch';
import ComparisonSection from '../component/research/compare';

export default function ResearchAcceleratorPage() {
  return (
    <div className="scroll-smooth bg-white min-h-screen">
      <Nav />
      <ResearchHero />
      <section id="why-research">
        <WhyResearch />
      </section>
      <ValueProposition />
      <JournalMarquee />
      <StudentPublicationsSection />
      {/* <ThreePAdvantage /> */}
      <Mentors />
      <ComparisonSection />
      <Footer />
    </div>
  );
}


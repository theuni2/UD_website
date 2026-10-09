'use client';

import React from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';
import CompetitionHero from '@/app/component/john-lock-essay/hero';
import ProgramSnapshot from '@/app/component/john-lock-essay/snapshot';
import CompetitionDeadlines from '@/app/component/john-lock-essay/deadline';
import MentorshipModel from '@/app/component/john-lock-essay/mentorshipmodel';
import WhyUniversitiesLove from '@/app/component/john-lock-essay/why';
import SimpleCurriculum from '@/app/component/john-lock-essay/syllabus';
import SuccessShowcase from '@/app/component/john-lock-essay/show';
import TestimonialGrid from '@/app/component/john-lock-essay/testimonial';

export default function EssayAcceleratorPage() {
  return (
    <div className="scroll-smooth bg-slate-950 text-white min-h-screen">
      <Nav />
      <CompetitionHero />
      <ProgramSnapshot />
      <CompetitionDeadlines />
      {/* <CompetitionDetails/> */}
      {/* <CompetitionTimeline/> */}
      <MentorshipModel />
      <WhyUniversitiesLove />
      {/* <WhyCollegesLoveThis/> */}
      <SimpleCurriculum />
      <SuccessShowcase />
      <TestimonialGrid />
      <Footer />
    </div>
  );
}
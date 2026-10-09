'use client';

import React, { useState } from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';
import LeadPopup from '@/app/component/leadpopup';
import InternshipHero from '@/app/component/internship/InternshipHero';
import DiscoveryShowcase from '@/app/component/internship/why';
import TopRecruiters from '@/app/component/internship/TopRecruiters';
import IgniteExperienceSection from '@/app/component/internship/Difference';
import PlacementTimelineSection from '@/app/component/internship/PlacementTimelineSection';
import TopFields from '@/app/component/internship/TopFields';
import ComparisonSection from '@/app/component/internship/compare';
import GuaranteeSection from '@/app/component/internship/GuaranteeSection';
import IgniteAchievementsSection from '@/app/component/internship/IgniteAchievementsSection';

export default function ShadowshipPage() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <div className="scroll-smooth bg-white min-h-screen">
      <Nav />
      <InternshipHero onOpenPopup={() => setPopupOpen(true)} />
      <section id="top-fields">
        <DiscoveryShowcase />
        <TopRecruiters />
        <IgniteExperienceSection />
        <PlacementTimelineSection />
        <TopFields />
      </section>
      <ComparisonSection />
      <GuaranteeSection />
      <IgniteAchievementsSection />

      {/* Lead Popup Modal */}
      <LeadPopup
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        level="undergrad"
      />

      <Footer />
    </div>
  );
}

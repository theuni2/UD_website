'use client';

import React, { useState } from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';
import LeadPopup from '@/app/component/leadpopup';

// Launchpad / Passion Project Components
import ClaimItHero from '@/app/component/launchpad/hero';
import ComparisonMatrix from '@/app/component/launchpad/aboutus';
import AlternativeComparisonList from '@/app/component/launchpad/difference';
import CompetitionsTimeline from '@/app/component/launchpad/keycompetition';
import NGOImpactSection from '@/app/component/launchpad/showcase';
import ShowcaseSection from '@/app/component/launchpad/project';

export default function PassionProjectAcceleratorPage() {
  const [popupOpen, setPopupOpen] = useState(false);

  return (
    <div className="scroll-smooth bg-white min-h-screen">
      <Nav />
      
      {/* Hero Section */}
      <ClaimItHero onOpenPopup={() => setPopupOpen(true)} />

      {/* Comparison Matrix (About Program / Premium Gold Standard) */}
      <ComparisonMatrix />

      {/* Alternative Comparison List (1:1 Strategy vs Generic Prep) */}
      <AlternativeComparisonList />

      {/* Key Competitions Timeline */}
      <CompetitionsTimeline />

      {/* NGO & On-Ground Experience Impact Gallery */}
      <NGOImpactSection />

      {/* Student Projects & Showcase Section */}
      <ShowcaseSection />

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
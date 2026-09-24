// src/app/study/uk/page.js

import React from 'react';
import StudyInUKClient from './UKClient';

export const metadata = {
  title: "Study in UK | Oxbridge & Russell Group Admissions Guide",
  description: "Complete guide to studying in the UK for international students. Explore Oxford, Cambridge, Imperial, LSE, UCAS personal statement requirements, and Graduate Route visas.",
  keywords: [
    "study in UK",
    "UK university admissions guide",
    "Oxbridge admissions guide",
    "UCAS personal statement international students",
    "Russell Group universities guide",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/study/uk",
  },
};

export default function Page() {
  return <StudyInUKClient />;
}

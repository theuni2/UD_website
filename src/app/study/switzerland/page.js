// src/app/study/switzerland/page.js

import React from 'react';
import StudyInSwitzerlandClient from './SwitzerlandClient';

export const metadata = {
  title: "Study in Switzerland | ETH Zurich & Top Universities Guide",
  description: "Complete guide to studying in Switzerland for international students. Explore top universities (ETH Zurich, EPFL, Geneva), engineering research programs, and admissions requirements.",
  keywords: [
    "study in Switzerland",
    "ETH Zurich admissions guide",
    "EPFL admissions international students",
    "Swiss university admissions",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/study/switzerland",
  },
};

export default function Page() {
  return <StudyInSwitzerlandClient />;
}

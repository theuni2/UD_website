// src/app/study/us/page.js

import React from 'react';
import StudyInUSClient from './USClient';

export const metadata = {
  title: "Study in USA | Top US College Admissions Guide",
  description: "Comprehensive guide to studying in the USA for international students. Explore top US universities (Harvard, Stanford, MIT, Columbia), Common App requirements, OPT work visas, and scholarships.",
  keywords: [
    "study in USA",
    "US college admissions guide",
    "Ivy League admissions guide",
    "Common App guidance international students",
    "top US universities for international students",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/study/us",
  },
};

export default function Page() {
  return <StudyInUSClient />;
}

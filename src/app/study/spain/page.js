// src/app/study/spain/page.js

import React from 'react';
import StudyInSpainClient from './SpainClient';

export const metadata = {
  title: "Study in Spain | Top Universities & Admissions Guidance",
  description: "Complete guide to studying in Spain for international students. Top universities (University of Barcelona, Madrid), admissions requirements, and affordable tuition options.",
  keywords: [
    "study in Spain",
    "Spain university admissions",
    "University of Barcelona admissions",
    "study in Europe affordable tuition",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/study/spain",
  },
};

export default function Page() {
  return <StudyInSpainClient />;
}

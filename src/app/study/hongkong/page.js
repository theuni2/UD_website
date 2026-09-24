// src/app/study/hongkong/page.js

import React from 'react';
import StudyInHongKongClient from './HongKongClient';

export const metadata = {
  title: "Study in Hong Kong | Top Universities & Admissions Guide",
  description: "Complete guide to studying in Hong Kong for international students. Explore top universities (HKU, CUHK, HKUST), admissions requirements, and visa guidance.",
  keywords: [
    "study in Hong Kong",
    "Hong Kong university admissions",
    "HKU admissions guide",
    "CUHK admissions",
    "HKUST international applicants",
  ],
  alternates: {
    canonical: "https://www.theunidiscovery.com/study/hongkong",
  },
};

export default function Page() {
  return <StudyInHongKongClient />;
}

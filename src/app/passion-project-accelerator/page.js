'use client';

import React from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

export default function PassionProjectAcceleratorPage() {
  return (
    <div className="bg-white min-h-screen">
      <Nav />
      <div className="max-w-4xl mx-auto py-24 px-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Passion Project Accelerator</h1>
        <p className="mt-4 text-gray-600">Turn your unique interests into standout extracurricular projects, research, and non-profit initiatives.</p>
      </div>
      <Footer />
    </div>
  );
}
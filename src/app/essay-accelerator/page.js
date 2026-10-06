'use client';

import React from 'react';
import Nav from '@/app/component/nav';
import Footer from '@/app/component/footer';

export default function EssayAcceleratorPage() {
  return (
    <div className="bg-white min-h-screen">
      <Nav />
      <div className="max-w-4xl mx-auto py-24 px-6 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Essay Accelerator Program</h1>
        <p className="mt-4 text-gray-600">Comprehensive essay mentoring and brainstorming for Ivy League and top global university applications.</p>
      </div>
      <Footer />
    </div>
  );
}
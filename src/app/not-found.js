// src/app/not-found.js

import Link from 'next/link';
import Nav from './component/nav';
import Footer from './component/footer';

export const metadata = {
  title: "Page Not Found | Uni Discovery",
  description: "The page you are looking for does not exist. Explore Uni Discovery university counselling, profile building, and admissions guides.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Nav />
      <div className="flex-grow flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center bg-white p-10 rounded-3xl shadow-xl border border-gray-200">
          <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-blue-100 text-[#3B4CCA] text-3xl font-extrabold mb-6">
            404
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed text-base">
            The page you requested may have moved or no longer exists. Explore our core services and admissions resources below:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
            <Link
              href="/counselling"
              className="p-4 rounded-xl border border-gray-200 hover:border-[#3B4CCA] hover:bg-blue-50/50 transition group"
            >
              <h3 className="font-bold text-gray-900 group-hover:text-[#3B4CCA]">🎓 College Counselling</h3>
              <p className="text-xs text-gray-500 mt-1">Ivy League, US, UK & Global University Guidance</p>
            </Link>

            <Link
              href="/profile-building"
              className="p-4 rounded-xl border border-gray-200 hover:border-[#3B4CCA] hover:bg-blue-50/50 transition group"
            >
              <h3 className="font-bold text-gray-900 group-hover:text-[#3B4CCA]">🚀 Student Profile Building</h3>
              <p className="text-xs text-gray-500 mt-1">Research programs, passion projects & spikes</p>
            </Link>

            <Link
              href="/masters-admissions"
              className="p-4 rounded-xl border border-gray-200 hover:border-[#3B4CCA] hover:bg-blue-50/50 transition group"
            >
              <h3 className="font-bold text-gray-900 group-hover:text-[#3B4CCA]">🏛️ Masters & Postgrad Prep</h3>
              <p className="text-xs text-gray-500 mt-1">SOPs, LORs, GRE & Graduate Admissions</p>
            </Link>

            <Link
              href="/job-readiness"
              className="p-4 rounded-xl border border-gray-200 hover:border-[#3B4CCA] hover:bg-blue-50/50 transition group"
            >
              <h3 className="font-bold text-gray-900 group-hover:text-[#3B4CCA]">💼 Job Readiness Program</h3>
              <p className="text-xs text-gray-500 mt-1">Global placement strategy & resume positioning</p>
            </Link>
          </div>

          <Link
            href="/"
            className="inline-block bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white font-semibold py-3 px-8 rounded-xl shadow-md hover:opacity-95 transition"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}

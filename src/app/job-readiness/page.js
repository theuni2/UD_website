'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  UserCheck,
  Globe,
  Award,
  TrendingUp,
  X,
  ZoomIn,
  Building2,
  ChevronRight,
  Star,
  ShieldCheck,
  Layers,
  Compass,
  FileText,
  Target,
  Zap,
  Check
} from 'lucide-react';

import Nav from '../component/nav';
import Footer from '../component/footer';
import LeadPopup from '../component/leadpopup';
import '../component/patnership.css';
import './job-readiness.css';

// Corporate Partner Logos matching Company Snapshof slide & Home Page
const COMPANY_LOGOS = [
  { name: 'Google', logo: '/images/companylogo/google.png' },
  { name: 'Microsoft', logo: '/images/companylogo/microsoft.png' },
  { name: 'PwC', logo: '/images/companylogo/pwc.png' },
  { name: 'EY', logo: '/images/companylogo/ey.png' },
  { name: 'Goldman Sachs', logo: '/images/companylogo/goldman_sachs.png' },
  { name: 'Deloitte', logo: '/images/companylogo/deloitte.png' },
  { name: 'Protiviti', logo: '/images/companylogo/protiviti.png' },
];

// 4 Strategic Levers matching Slide 1
const LEVERS_DATA = [
  {
    id: '01',
    title: 'CAREER DIRECTION / PROSPECTING',
    shortDesc: 'Identify the right roles, industries, markets, and career path.',
    icon: Compass,
    details: [
      'Comprehensive skill gap assessment & profile benchmark',
      'Target role, industry & global market positioning',
      'Personalized career roadmap & upskilling recommendations',
      'Internal assessment tools & brainstorming sessions'
    ]
  },
  {
    id: '02',
    title: 'PROFILE POSITIONING',
    shortDesc: 'Build a strong resume, LinkedIn profile, and professional narrative.',
    icon: FileText,
    details: [
      'ATS-optimized resume restructuring & formatting',
      'High-impact LinkedIn profile optimization',
      'Posting frequency strategy for 100k+ impressions',
      'Cold email & direct outreach template vault'
    ]
  },
  {
    id: '03',
    title: 'GLOBAL JOB SEARCH / TEMPLATISATION',
    shortDesc: 'Learn how to find, target, and proactively reach the right opportunities.',
    icon: Globe,
    details: [
      'Target company & recruiter pipeline construction',
      'Decision-maker identification (Hiring Managers, HR, VPs)',
      'Hacks & personalized outreach strategies to connect',
      'Create high-value opportunities beyond traditional listings'
    ]
  },
  {
    id: '04',
    title: 'INTERVIEW → OFFER',
    shortDesc: 'Prepare for interviews, build confidence, and negotiate the right offer.',
    icon: Award,
    details: [
      'Up to 5 mock interview rounds with top-firm mentors',
      'HR, behavioral, role-specific & situational prep',
      'Detailed actionable feedback after every single round',
      'Salary negotiation strategy & offer acceptance guidance'
    ]
  }
];

// Snapshots Proof Items matching Slide 2
const SNAPSHOTS_DATA = [
  {
    id: 'linkedin',
    title: 'LinkedIn Profile Positioning',
    tag: '25,016 followers · 500+ connections',
    subtitle: 'Ananya Sachdev | 2x EdTech Founder',
    description: 'SRCC | Columbia University | Author | Ex-Rakuten Sports | 2x TEDx Speaker | Josh Talks | LinkedIn Creator',
    img: '/images/profile_building_hero.png',
    badge: '25k+ Followers',
    details: [
      '25,016+ Active Followers & 500+ Connections',
      'SRCC & Columbia University executive positioning',
      '2x TEDx Speaker & Josh Talks featured creator'
    ]
  },
  {
    id: 'resume',
    title: 'Executive Resume Audit',
    tag: 'Carnegie Mellon University ECE & Quant Finance',
    subtitle: 'ECE Sophomore at Carnegie Mellon University',
    description: 'Relevant Coursework: Principles of Imperative Computation, Math Finance, Signals & Systems. Prepped at The Doon School.',
    img: '/images/hero/interview.png',
    badge: 'CMU Quant Resume',
    details: [
      'Sophomore at Carnegie Mellon University (Pittsburgh, PA)',
      'Quantitative finance & software development focus',
      'Structured academic & project experience layout'
    ]
  },
  {
    id: 'analytics',
    title: 'Content Performance Trajectory',
    tag: '163,395 Impressions (+27% Growth)',
    subtitle: 'Exponential Impression & Visibility Growth',
    description: 'Cumulative post performance trajectory over 90 days resulting in direct inbound recruiter messages.',
    img: '/images/service_3.jpg',
    badge: '163k+ Impressions',
    details: [
      '163,395 total profile impressions',
      '+27% growth vs prior 90-day benchmark',
      'Proven inbound recruiter visibility strategy'
    ]
  },
  {
    id: 'offer',
    title: 'Google Offer Letter Milestone',
    tag: 'Official Offer Letter Confirmation',
    subtitle: 'Delighted to offer the position of Senior Program Manager',
    description: 'Official Google LLC offer letter confirming successful placement through the end-to-end readiness methodology.',
    img: '/images/hero/entre.png',
    badge: 'Google Offer Letter',
    details: [
      'Exempt position offer at Google LLC',
      'Senior Program Manager level placement',
      'End-to-end offer negotiation support'
    ]
  }
];

// Program Structure Weeks matching Slide 4
const PROGRAM_WEEKS = [
  {
    weekNum: 'Weeks 1-2',
    title: 'Career Audit & Job Search Strategy',
    focus: 'Assess student profile, target roles, skill gaps & upskilling via internal assessments.',
    bulletPoints: [
      'Assess student profile, interests, target roles and markets',
      'Identify skill gaps and recommend upskilling courses/certifications',
      'Utilize strategic brainstorming + proprietary internal tools/assessments',
      'Establish a clear, measurable 8-week execution roadmap'
    ]
  },
  {
    weekNum: 'Weeks 3-4',
    title: 'Resume & LinkedIn Positioning',
    focus: 'Restructure Resume, optimize LinkedIn profile, posting strategy & email templates.',
    bulletPoints: [
      'Restructure Resume for ATS compatibility & recruiter scanning',
      'Optimize LinkedIn profile positioning experience, skills & achievements',
      'Set posting frequency to determine views & recruiter engagement',
      'Templates provided for high-converting cold emails and LinkedIn messages'
    ]
  },
  {
    weekNum: 'Weeks 5-6',
    title: 'Global Prospecting & Outreach',
    focus: 'Build targeted company pipeline, identify decision-makers & personalized outreach.',
    bulletPoints: [
      'Build a targeted company and recruiter pipeline',
      'Identify relevant decision-makers & hacks to connect with HR/Managers',
      'Deploy personalized outreach strategies for global markets',
      'Create hidden job market opportunities beyond traditional portals'
    ]
  },
  {
    weekNum: 'Weeks 7-8',
    title: 'Interview Preparation & Mock Rounds',
    focus: 'Up to 5 mock interview rounds with detailed feedback directly with top firm mentor/Founder.',
    bulletPoints: [
      'Conduct up to 5 mock interview rounds (HR, behavioral, role-specific & situational)',
      'Receive actionable feedback & improvement steps after each round',
      'Practice directly with a technical mentor from a top firm or the Founder',
      'Master salary negotiation techniques & evaluate competing offers'
    ]
  }
];

export default function JobReadinessPage() {
  const [popupOpen, setPopupOpen] = useState(false);
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const [selectedSnapshot, setSelectedSnapshot] = useState(null);

  return (
    <div className="min-h-screen bg-[#ffffff] text-gray-800 font-sans selection:bg-[#3B4CCA] selection:text-white">
      {/* Site Header Nav */}
      <Nav />

      {/* Main Hero Header Section - EXACT UI & DESIGN MATCH TO HOME HERO */}
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-white to-blue-100">
        <section className="text-gray-600 body-font">
          <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
            
            {/* Glossy Tag matching Home Page */}
            <div className="mx-auto rounded-4xl bg-white/10 px-4 py-1 font-extrabold backdrop-blur-md shadow-md border border-orange-500 mb-2">
              Uni Discovery
            </div>

            <div className="text-center lg:w-2/3 w-full">
              {/* Heading matching Home Page structure */}
              <h1 className="title-font sm:text-7xl text-3xl mb-4 text-gray-900 font-bold">
                What Direct to <span className="animated-gradient-text">Job Readiness</span>
              </h1>

              {/* Subtitle matching Home Page paragraph styling */}
              <p className="mb-8 leading-relaxed text-gray-700 text-lg sm:text-xl">
                A degree is only the starting point. <br />
                We focus on the levers that increasingly determine whether you get noticed and hired! <br />
                From profile positioning to mock interview prep — we guide you to <span className="font-bold">top corporate offers.</span>
              </p>

              {/* Button Group matching Home Hero */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-4">
                <a
                 
                  style={{
                    animation: 'glowPulse 2s infinite',
                    boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
                  }}
                  href='/contact'
                  className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3 px-6 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:brightness-110 w-full sm:w-auto font-bold"
                >
                  Book 1:1 Readiness Session &rarr;
                </a>

                <a href="#levers">
                  <button className="inline-flex items-center justify-center text-gray-700 bg-gray-100 border-2 border-blue-600 rounded-xl py-3 px-6 text-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-white transform transition-all active:scale-95 w-full sm:w-auto font-medium shadow-sm">
                    Explore 4 Levers
                  </button>
                </a>
              </div>

              {/* Logos Section matching Home Hero */}
              <div className="mt-20">
                <p className="text-sm font-bold text-black uppercase tracking-[0.25em] mb-8">
                  OUR GRADUATES PLACED AT & RECRUITERS
                </p>

                <div className="flex flex-wrap justify-center items-center gap-10 opacity-80 grayscale-0 transition-all duration-500">
                  <img
                    src="/images/companylogo/google.png"
                    alt="Google"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                  <img
                    src="/images/companylogo/microsoft.png"
                    alt="Microsoft"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                  <img
                    src="/images/companylogo/pwc.png"
                    alt="PwC"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                  <img
                    src="/images/companylogo/ey.png"
                    alt="EY"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                  <img
                    src="/images/companylogo/goldman_sachs.png"
                    alt="Goldman Sachs"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                  <img
                    src="/images/companylogo/deloitte.png"
                    alt="Deloitte"
                    className="h-12 object-contain hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      {/* Section 1: The 4 Strategic Levers matching Slide 1 & Home Style */}
      <section id="levers" className="py-24 bg-white text-gray-900 border-b border-gray-200">
        <div className="container mx-auto px-5">
          
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-lg">
              Core Pillars
            </div>
            <h2 className="title-font sm:text-5xl text-4xl mb-4 font-extrabold text-gray-900">
              The 4 Levers of <span className="animated-gradient-text">Readiness</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              We prep students for the 4 levers that turn skillsets into top-tier corporate interviews.
            </p>
          </div>

          {/* 4 Cards Grid - Styled like Slide 1 Levers with Home Page Card Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {LEVERS_DATA.map((lever, index) => {
              const IconComp = lever.icon;

              return (
                <motion.div
                  key={lever.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg border-2 border-blue-600 p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                >
                  {/* Top Badge Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-14 h-14 rounded-full bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                      {lever.id}
                    </span>
                    <div className="p-3 rounded-xl bg-indigo-50 text-[#3B4CCA]">
                      <IconComp className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-extrabold text-gray-900 mb-2 group-hover:text-[#3B4CCA] transition-colors">
                    {lever.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {lever.shortDesc}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-2.5 pt-4 border-t border-gray-100 text-xs sm:text-sm text-gray-700 font-medium">
                    {lever.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#3B4CCA] shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Section 2: Snapshots - Wall of Proof matching Slide 2 & Home Founder Style */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900 border-b border-gray-200">
        <div className="container mx-auto px-5">
          
          <div className="text-center mb-16">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-lg">
              Empirical Proof
            </div>
            <h2 className="title-font sm:text-5xl text-4xl mb-4 font-extrabold text-gray-900">
              Snapshots of <span className="animated-gradient-text">Success</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Real candidate profiles, resume overhauls, content performance, and Google offer letters.
            </p>
          </div>

          {/* Snapshots Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {SNAPSHOTS_DATA.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                onClick={() => setSelectedSnapshot(item)}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 cursor-pointer group hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-md bg-indigo-50 text-[#3B4CCA] text-xs font-bold border border-indigo-100">
                    {item.tag}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-[#3B4CCA] group-hover:text-white transition-colors">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#3B4CCA] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-indigo-600 mb-3">{item.subtitle}</p>
                <p className="text-gray-600 text-xs sm:text-sm mb-6 leading-relaxed">
                  {item.description}
                </p>

                {/* Snapshot Image Box */}
                <div className="relative h-56 w-full rounded-xl overflow-hidden bg-slate-900 border border-gray-200">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg text-xs font-bold text-gray-900">
                    <span className="text-[#3B4CCA]">{item.badge}</span>
                    <span className="text-xs text-gray-500">Click to expand &rarr;</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Zoom Modal */}
      <AnimatePresence>
        {selectedSnapshot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSnapshot(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white border-2 border-indigo-500 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8 text-gray-900"
            >
              <button
                onClick={() => setSelectedSnapshot(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="px-3 py-1 rounded-md bg-indigo-50 text-[#3B4CCA] text-xs font-bold border border-indigo-100 inline-block mb-3">
                {selectedSnapshot.tag}
              </span>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedSnapshot.title}</h3>
              <p className="text-sm text-gray-600 mb-6">{selectedSnapshot.description}</p>

              <div className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden bg-slate-900 border border-gray-200 mb-6">
                <Image
                  src={selectedSnapshot.img}
                  alt={selectedSnapshot.title}
                  fill
                  className="object-contain p-2"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200">
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase">Verified Proof Item</div>
                  <div className="text-base font-bold text-[#3B4CCA]">{selectedSnapshot.subtitle}</div>
                </div>

                {/* <button
                  onClick={() => {
                    setSelectedSnapshot(null);
                    setPopupOpen(true);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
                >
                  Book 1:1 Consultation
                </button> */}
                
                <a href='/contact' target='_blank'>
                <button
                  
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white font-bold text-sm shadow-md hover:scale-105 transition-transform"
                >
                  Book 1:1 Consultation
                </button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section 3: Company Snapshot matching Slide 3 & Home Page */}
      <section className="py-24 bg-white border-b border-gray-200">
        <div className="container mx-auto px-5">
          <div className="flex flex-col items-center mb-12">
            <div className="h-1 bg-gray-200 rounded overflow-hidden w-24 mb-4">
              <div className="w-full h-full bg-indigo-500"></div>
            </div>
            <h2 className="text-gray-900 font-bold title-font text-3xl sm:text-4xl text-center">
              Company Snapshot
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto mt-3 text-base">
              Empowering graduates to build the skills, positioning, networks and confidence to access opportunities across <span className="font-bold text-gray-900">India and global markets.</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12 max-w-5xl mx-auto pt-6">
            <img src="/images/companylogo/google.png" alt="Google" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/microsoft.png" alt="Microsoft" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/pwc.png" alt="PwC" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/ey.png" alt="EY" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/goldman_sachs.png" alt="Goldman Sachs" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/deloitte.png" alt="Deloitte" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
            <img src="/images/companylogo/protiviti.png" alt="Protiviti" className="h-12 object-contain hover:scale-110 transition-transform duration-300" />
          </div>
        </div>
      </section>

      {/* Section 4: Program Structure matching Slide 4 & Home Style */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-b border-gray-200">
        <div className="container mx-auto px-5">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-lg">
              8-Week Path
            </div>
            <h2 className="title-font sm:text-5xl text-4xl mb-4 font-extrabold text-gray-900">
              Program <span className="animated-gradient-text">Structure</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Step-by-step 8-week curriculum engineered to take you from profile audit to mock interview rounds.
            </p>
          </div>

          {/* Interactive Week Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
            {PROGRAM_WEEKS.map((w, idx) => (
              <button
                key={idx}
                onClick={() => setActiveWeekIndex(idx)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 border-2 ${
                  activeWeekIndex === idx
                    ? 'bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] text-white border-transparent shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400'
                }`}
              >
                {w.weekNum}
              </button>
            ))}
          </div>

          {/* Week Card */}
          <motion.div
            key={activeWeekIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto bg-white rounded-2xl border-2 border-indigo-600 p-8 sm:p-10 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-200">
              <div>
                <span className="px-3 py-1 rounded-md bg-indigo-100 text-indigo-700 text-xs font-bold uppercase inline-block mb-2">
                  {PROGRAM_WEEKS[activeWeekIndex].weekNum}
                </span>
                <h3 className="text-2xl font-bold text-gray-900">
                  {PROGRAM_WEEKS[activeWeekIndex].title}
                </h3>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Focus</h4>
              <p className="text-base font-bold text-[#3B4CCA]">
                {PROGRAM_WEEKS[activeWeekIndex].focus}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Key Action Items</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROGRAM_WEEKS[activeWeekIndex].bulletPoints.map((point, pIdx) => (
                  <div key={pIdx} className="bg-indigo-50/50 p-3.5 rounded-xl border border-indigo-100 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3B4CCA] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-gray-800 leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-200 text-center">
              <p className="text-xs text-gray-500">
                <span className="font-bold text-gray-900">Note:</span> The above rows/ weeks can be interchanged depending on service you need first.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Section 5: Methodology matching Slide 5 & Home Style */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-5">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-100 rounded-lg">
              Quality Assurance
            </div>
            <h2 className="title-font sm:text-5xl text-4xl mb-4 font-extrabold text-gray-900">
              2-Check <span className="animated-gradient-text">Methodology</span>
            </h2>
            <p className="text-gray-700 text-lg font-semibold max-w-2xl mx-auto leading-relaxed">
              Each profile goes through <span className="font-bold text-gray-900">2 rounds of checks internally.</span> With <span className="text-[#3B4CCA] font-bold">unlimited edits to satisfaction</span> in each round.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            {/* Check 1 Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-white border-2 border-indigo-600 p-8 shadow-lg text-center space-y-4 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                Check 1
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                Internal experts work on templates, corrections along with the student till satisfaction.
              </p>
            </motion.div>

            {/* Check 2 Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-white border-2 border-indigo-600 p-8 shadow-lg text-center space-y-4 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-3">
                Check 2
              </h3>
              <p className="text-gray-700 text-base leading-relaxed">
                The Founder or Internal Authority overlooks the final document before it’s released publicly.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Final Call To Action Banner matching Home Hero */}
      <section className="py-20 bg-gradient-to-br from-blue-200 via-white to-blue-100 text-center border-t border-gray-200">
        <div className="container mx-auto px-5 max-w-3xl">
          <h2 className="title-font sm:text-5xl text-3xl mb-4 text-gray-900 font-bold">
            Ready for Direct <span className="animated-gradient-text">Job Readiness?</span>
          </h2>
          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            Book a 1:1 session to audit your profile, identify target global roles, and map your 8-week path.
          </p>

          <button
            onClick={() => setPopupOpen(true)}
            style={{
              animation: 'glowPulse 2s infinite',
              boxShadow: '0 0 10px rgba(106, 13, 173, 0.6)',
            }}
            className="inline-flex items-center justify-center text-white bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] border-0 py-3.5 px-8 rounded-xl text-lg shadow-lg transform transition-all duration-300 hover:scale-105 font-bold"
          >
            Book a 1:1 Session &rarr;
          </button>
        </div>
      </section>

      {/* Lead Popup Modal */}
      <LeadPopup
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        level="undergrad"
      />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}

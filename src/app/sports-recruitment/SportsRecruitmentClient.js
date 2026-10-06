'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Video, 
  Award, 
  Calendar, 
  FileSpreadsheet, 
  Target, 
  Send, 
  GraduationCap, 
  CheckCircle2, 
  ChevronDown, 
  ArrowRight, 
  Sparkles, 
  Dumbbell, 
  ShieldCheck, 
  Activity, 
  Users, 
  Star, 
  Medal 
} from 'lucide-react';

export default function SportsRecruitmentClient() {
  const [activeSport, setActiveSport] = useState('golf');
  const [openFaq, setOpenFaq] = useState(null);

  // Exact 8 Points from Slide
  const slideServices = [
    { label: 'Highlight Video', sub: 'Skills and game footage' },
    { label: 'Tournaments', sub: 'State to global results' },
    { label: 'Scores', sub: 'Stats, GPA & SAT' },
    { label: 'NCAA Eligibility', sub: 'Clearinghouse & core courses' },
    { label: 'Athletic Resume', sub: 'Measurables & press kit' },
    { label: 'Handicap & Rankings', sub: 'UTR, AJGA, FINA & WAGR' },
    { label: 'Coach Outreach', sub: 'Direct pitching & showcase camps' },
    { label: 'Scholarships', sub: 'Athletic aid & NIL strategy' }
  ];

  // Authentic Collegiate Recruiter Logos
  const slideLogos = [
    { name: 'Duke University', src: '/images/logos/duke.svg', width: 90, height: 36 },
    { name: 'Yale University', src: '/images/collegelogo/yale.png', width: 68, height: 68 },
    { name: 'Harvard University', src: '/images/collegelogo/harvard.png', width: 68, height: 68 },
    { name: 'Princeton University', src: '/images/collegelogo/princeton.png', width: 68, height: 68 },
    { name: 'The University of Texas at Austin', src: '/images/logos/texas.svg', width: 72, height: 40 },
    { name: 'UCLA', src: '/images/logos/ucla.svg', width: 90, height: 36 },
    { name: 'University of Michigan', src: '/images/logos/michigan.svg', width: 54, height: 40 },
    { name: 'Cornell University', src: '/images/logos/cornell.svg', width: 52, height: 52 },
    { name: 'Stanford University', src: '/images/collegelogo/stanford.png', width: 68, height: 68 },
    { name: 'Columbia University', src: '/images/collegelogo/columbia.png', width: 68, height: 68 },
    { name: 'University of Pennsylvania', src: '/images/logos/upenn.svg', width: 90, height: 38 },
    { name: 'University of Oxford', src: '/images/collegelogo/oxford.png', width: 68, height: 68 }
  ];

  const sports = [
    {
      id: 'golf',
      title: 'Golf',
      icon: Target,
      badge: 'AJGA & WAGR Circuits',
      image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=900&q=80',
      tagline: 'Scratch & Low Handicap Men’s and Women’s College Golf Recruitment',
      metrics: 'Target Handicap: Scratch to +3.0 (D1) | < 3.0 (D3/Ivy)',
      benchmarks: [
        'AJGA / WAGR tournament scheduling & scoring differential optimization',
        'Swing analysis video & on-course strategy film editing for college coaches',
        'Indian Golf Union (IGU) & US Junior circuit ranking conversion',
        'Direct coach outreach targeting NCAA D1, D2, D3 and Ivy League golf programs'
      ],
      topPrograms: ['Stanford', 'Texas at Austin', 'Arizona State', 'Duke', 'Harvard', 'Vanderbilt']
    },
    {
      id: 'tennis',
      title: 'Tennis',
      icon: Activity,
      badge: 'UTR & ITF Juniors',
      image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=900&q=80',
      tagline: 'Men’s and Women’s Collegiate Tennis Recruiting (NCAA & Ivy League)',
      metrics: 'Target UTR: 11.5+ (Men D1), 9.0+ (Women D1) | 10.0+ (Men D3), 7.5+ (Women D3)',
      benchmarks: [
        'Universal Tennis Rating (UTR) & ITF Junior circuit acceleration',
        'Match play unedited game footage & technical stroke breakdown highlight reels',
        'AITA national points conversion and Asian Tennis Federation (ATF) positioning',
        'Official visit planning and coach dialogue across Power 4 & Ivy conferences'
      ],
      topPrograms: ['UCLA', 'Stanford', 'USC', 'Columbia', 'Texas', 'Harvard', 'Wake Forest']
    },
    {
      id: 'squash',
      title: 'Squash',
      icon: Trophy,
      badge: 'CSA & US Squash Junior',
      image: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=900&q=80',
      tagline: 'Elite Ivy League, NESCAC & College Squash Association (CSA) Recruiting',
      metrics: 'Target Junior Ranking: Top 10 National / Top 50 Asian Junior',
      benchmarks: [
        'US Squash Junior Champions Tour (JCT) & British Junior Open exposure',
        'Full match film with tactical rally analysis and physical fitness splits',
        'Academic Index (AI) balancing for Harvard, Trinity, Yale, Penn, Princeton squash',
        'Recruiting coordinator communication and early admissions support'
      ],
      topPrograms: ['Harvard', 'Trinity College', 'Penn', 'Yale', 'Princeton', 'Columbia', 'Dartmouth']
    },
    {
      id: 'soccer',
      title: 'Soccer / Football',
      icon: Users,
      badge: 'MLS Next & ECNL Standard',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
      tagline: 'Position-Specific College Soccer Recruiting (D1, D2, D3 & NAIA)',
      metrics: 'Verified Game Speed, Match Highlights & Elite Academy League Footage',
      benchmarks: [
        'Position-specific skills video with spotlight isolations and match situation film',
        'Showcase camp selection (ID camps at top US university campuses)',
        'Physical metrics tracking (10m/30m sprints, beep test, vertical jump)',
        'Coach outreach to over 200+ university soccer programs with verified stats'
      ],
      topPrograms: ['Stanford', 'Indiana', 'Georgetown', 'Wake Forest', 'UCLA', 'Maryland', 'Duke']
    },
    {
      id: 'swimming',
      title: 'Swimming & Track',
      icon: Dumbbell,
      badge: 'NCAA A/B Cuts',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=900&q=80',
      tagline: 'Time-Based Performance Recruiting for Aquatics and Track & Field',
      metrics: 'Target Times: Meet NCAA D1 / D3 Championship qualifying benchmarks',
      benchmarks: [
        'Short Course Yards (SCY) to Long Course Meters (LCM) time conversions',
        'Swimcloud / Athletic.net verified recruitment profile creation',
        'Psych sheets and state/national championship video verification',
        'Academic scholarship pairing with athletic grant maximization'
      ],
      topPrograms: ['Texas', 'Cal Berkeley', 'Florida', 'Michigan', 'Stanford', 'Virginia', 'Harvard']
    },
    {
      id: 'rowing',
      title: 'Rowing, Basketball & More',
      icon: Award,
      badge: 'Multi-Sport Recruitment',
      image: 'https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=900&q=80',
      tagline: 'Rowing (Erg 2k Times), Basketball, Badminton, Cricket, and Field Hockey',
      metrics: 'Verified 2k Erg Splits / Position Measurables / National Rankings',
      benchmarks: [
        'Concept2 2k ergometer verified video recordings and splits progression',
        'Game tape editing with offensive/defensive situational showcases',
        'Academic clearance and core course alignment for NCAA Eligibility Center',
        'Direct connection to college recruiting coordinators across North America & UK'
      ],
      topPrograms: ['Yale (Rowing)', 'Washington (Rowing)', 'Duke (Basketball)', 'Michigan', 'Oxford (Blues)']
    }
  ];

  // 8 Pillars with Clean Professional Cards (No Broken Images, No Explore Service button)
  const whatWeHelpWith = [
    {
      num: '01',
      title: 'Highlight Video: Skills & Game Footage',
      desc: 'Professional multi-angle video editing featuring spotlight trackers, verified game situations, unedited skill clips, and coach-specific timestamp indexes.',
      icon: Video,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      num: '02',
      title: 'Tournaments: State to Global Results',
      desc: 'Strategic competition scheduling across national (AITA, IGU) and international circuits (ITF, AJGA, UTR, JCT) to maximize recruiting visibility.',
      icon: Calendar,
      color: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      num: '03',
      title: 'Scores: Stats, GPA & SAT/ACT',
      desc: 'Academic Index (AI) optimization ensuring your high school GPA and SAT/ACT scores satisfy rigorous Ivy League and NCAA recruiting bands.',
      icon: FileSpreadsheet,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      num: '04',
      title: 'NCAA & NAIA Eligibility Clearance',
      desc: 'Complete guidance on NCAA Eligibility Center registration, 16 core course calculations, transcript validation, and amateurism certification.',
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200'
    },
    {
      num: '05',
      title: 'Athletic Resume & Press Kit',
      desc: 'Clean, professional player profiles highlighting physical measurables, verified stats, head coach references, tournament history, and academic transcripts.',
      icon: Award,
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      num: '06',
      title: 'Handicap & Verified Rankings',
      desc: 'Official validation and international conversion of Golf Handicap, UTR ratings, FINA swimming points, and national federation rankings.',
      icon: Target,
      color: 'bg-rose-50 text-rose-600 border-rose-200'
    },
    {
      num: '07',
      title: 'Direct College Coach Outreach',
      desc: 'Personalized email campaigns, open-rate tracking, phone/video call prep, showcase ID camp targeting, and unofficial/official campus visit logistics.',
      icon: Send,
      color: 'bg-teal-50 text-teal-600 border-teal-200'
    },
    {
      num: '08',
      title: 'Scholarships: Athletic Aid & NIL',
      desc: 'Maximizing full and partial athletic scholarships (Equivalency vs Headcount sports) and navigating Name, Image, and Likeness (NIL) opportunities.',
      icon: GraduationCap,
      color: 'bg-yellow-50 text-yellow-700 border-yellow-200'
    }
  ];

  const studentAthleteSpotlights = [
    {
      name: 'Kabir M.',
      sport: 'Men’s Golf',
      school: 'University of Texas at Austin',
      scholarship: 'Full D1 Athletic Scholarship',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      quote: 'Uni Discovery connected me directly with Power 4 golf coaches. My swing reels and WAGR tournament scheduling made all the difference!'
    },
    {
      name: 'Ananya P.',
      sport: 'Women’s Tennis',
      school: 'Stanford University',
      scholarship: 'NCAA D1 Recruited Athlete',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      quote: 'From optimizing my UTR score to balancing my SAT for the Academic Index, the guidance was meticulous every step of the way.'
    },
    {
      name: 'Dev R.',
      sport: 'Men’s Squash',
      school: 'Harvard University',
      scholarship: 'Ivy League Recruited Athlete',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      quote: 'After competing at the British Junior Open, Uni Discovery helped me navigate official visits and secure early admissions clearance with Harvard.'
    }
  ];

  const topRecruiters = [
    { name: 'Stanford University', division: 'NCAA Division I (ACC)', logo: '🌲', focus: 'Golf, Tennis, Swimming, Soccer, Rowing' },
    { name: 'Harvard University', division: 'NCAA Division I (Ivy League)', logo: '🎓', focus: 'Squash, Rowing, Tennis, Golf, Track & Field' },
    { name: 'Yale University', division: 'NCAA Division I (Ivy League)', logo: '🐶', focus: 'Squash, Golf, Rowing, Tennis, Lacrosse' },
    { name: 'Princeton University', division: 'NCAA Division I (Ivy League)', logo: '🐯', focus: 'Squash, Rowing, Track & Field, Swimming' },
    { name: 'Columbia University', division: 'NCAA Division I (Ivy League)', logo: '🦁', focus: 'Tennis, Squash, Archery, Track' },
    { name: 'University of Pennsylvania', division: 'NCAA Division I (Ivy League)', logo: '🏛️', focus: 'Squash, Track, Tennis, Rowing' },
    { name: 'Duke University', division: 'NCAA Division I (ACC)', logo: '🔵', focus: 'Basketball, Golf, Tennis, Soccer' },
    { name: 'UCLA', division: 'NCAA Division I (Big Ten)', logo: '🐻', focus: 'Tennis, Soccer, Gymnastics, Water Polo' },
    { name: 'The University of Texas at Austin', division: 'NCAA Division I (SEC)', logo: '🐂', focus: 'Golf, Swimming, Tennis, Track & Field' },
    { name: 'University of Michigan', division: 'NCAA Division I (Big Ten)', logo: '〽️', focus: 'Swimming, Football, Gymnastics, Rowing' },
    { name: 'Cornell University', division: 'NCAA Division I (Ivy League)', logo: '🐻', focus: 'Squash, Hockey, Rowing, Track' },
    { name: 'University of Oxford', division: 'UK University Sports (BUCS / Blues)', logo: '🚣', focus: 'Rowing, Cricket, Rugby, Tennis' }
  ];

  const recruitmentFunnel = [
    {
      step: 'Step 01',
      title: 'Athletic & Academic Audit',
      desc: 'We analyze your competitive match stats, video footage, handicap/UTR/times, and high school GPA/SAT to identify your realistic NCAA Division and target college list.'
    },
    {
      step: 'Step 02',
      title: 'Highlight Reel & Digital Resume',
      desc: 'Our production team crafts high-definition highlight reels with isolation spot shadows, verified stat overlays, and an online player profile that coaches can review in seconds.'
    },
    {
      step: 'Step 03',
      title: 'Targeted Coach Outreach & ID Camps',
      desc: 'We execute personalized email and video pitches to head coaches and recruiting coordinators, timing submissions around key NCAA recruiting calendar windows and summer showcase camps.'
    },
    {
      step: 'Step 04',
      title: 'Official Visits & Coach Dialogue',
      desc: 'We prep you for 1-on-1 coach calls, pre-read academic submissions, and official/unofficial campus visits where coaches evaluate your team fit and scholarship offer.'
    },
    {
      step: 'Step 05',
      title: 'Offer Negotiation & NLI Signing',
      desc: 'We assist with evaluating scholarship offers, financial aid packages, admissions likely letters, and National Letter of Intent (NLI) commitments.'
    }
  ];

  const faqs = [
    {
      q: 'How does athletic recruitment work for international students?',
      a: 'International student-athletes are eligible for NCAA Division I, II, III and NAIA recruitment. College coaches actively scout international tournaments (ITF, AJGA, WAGR, FINA). With verified highlight film, strong competition rankings, and NCAA Eligibility Center clearance, international athletes can earn admission and lucrative athletic scholarships at top US universities.'
    },
    {
      q: 'What is the Academic Index (AI) used by Ivy League universities?',
      a: 'The Ivy League does not award athletic scholarships based solely on athletic ability; instead, all aid is need-based. The Ivy League uses the Academic Index (AI)—a formula combining high school GPA, class rank, and SAT/ACT scores—to ensure recruited athletes meet strict academic eligibility standards.'
    },
    {
      q: 'What is the difference between NCAA Division I, II, and III?',
      a: 'Division I offers the highest level of athletic competition with full and partial athletic scholarships. Division II also offers athletic scholarships with a strong athletic/academic balance. Division III (including MIT, NYU, Amherst, Williams, Johns Hopkins) does not award athletic scholarships, but offers substantial merit and need-based financial aid with elite academics and dedicated athletic recruitment spots.'
    },
    {
      q: 'When should a student-athlete start the recruiting process?',
      a: 'The best time to start is in Grade 9 or early Grade 10. By starting early, you can structure your tournament schedule, build your highlight video library, register with the NCAA Eligibility Center, and begin building relationships with college coaches before official recruiting opens in Grade 11 (June 15 after sophomore year for most D1 sports).'
    },
    {
      q: 'How does Uni Discovery help with college coach outreach?',
      a: 'We craft professional player pitch decks, curate coach-ready video highlight reels, identify target collegiate programs that match your athletic and academic metrics, and provide coaching on professional email etiquette and interview preparation for coach phone calls.'
    }
  ];

  return (
    <div className="bg-white text-gray-800 selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION WITH SPORTS ACTION COLLAGE & ANIMATIONS */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-amber-500/10 via-orange-50/40 to-white">
        
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-300/25 via-orange-200/15 to-transparent pointer-events-none -z-10" />
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-orange-400/10 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-96 h-96 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            
            {/* Left Column: Headlines & CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 text-center lg:text-left space-y-6"
            >
              
              {/* Badge */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-orange-700 bg-orange-100/80 border border-orange-300/60 shadow-xs"
              >
                <Trophy className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                <span>NCAA D1 • D2 • D3 • NAIA • Ivy League Athletic Admissions</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
                Turn Your Sport Into <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 bg-clip-text text-transparent">Admissions</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Direct college coach outreach, highlight reel production, NCAA eligibility clearance, and athletic scholarship strategy for competitive student-athletes worldwide.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link href="/contact" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold py-3.5 px-8 rounded-full shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 text-base cursor-pointer"
                  >
                    <span>Contact Us Today</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
                <a href="#sports" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-800 font-semibold py-3.5 px-7 rounded-full border border-gray-200 shadow-xs transition-all text-base cursor-pointer"
                  >
                    Explore Sports Covered
                  </motion.button>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>200+ Verified Collegiate Coach Connections</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>100% NCAA Clearinghouse Success</span>
                </div>
              </div>

            </motion.div>

            {/* Right Column: Sports Action Collage with Floating Badges */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 relative">
                
                {/* Image 1: Golf Swing */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] group">
                  <Image 
                    src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&w=700&q=80" 
                    alt="Collegiate Golf Recruiting" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-600/90 px-2 py-0.5 rounded">Golf (AJGA / WAGR)</span>
                    <p className="text-xs font-semibold mt-1">NCAA D1 & Ivy Teams</p>
                  </div>
                </div>

                {/* Image 2: Tennis Match */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] mt-6 group">
                  <Image 
                    src="https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=700&q=80" 
                    alt="Tennis Player College Recruitment" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-600/90 px-2 py-0.5 rounded">Tennis (UTR 11.5+)</span>
                    <p className="text-xs font-semibold mt-1">Power 4 Recruitment</p>
                  </div>
                </div>

                {/* Image 3: Soccer Action */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] -mt-6 group">
                  <Image 
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=700&q=80" 
                    alt="College Soccer Match Footage" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-600/90 px-2 py-0.5 rounded">Soccer / Football</span>
                    <p className="text-xs font-semibold mt-1">ID Camps & Reels</p>
                  </div>
                </div>

                {/* Image 4: Swimming & Track */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] group">
                  <Image 
                    src="https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=700&q=80" 
                    alt="Competitive Swimming Recruiting" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-600/90 px-2 py-0.5 rounded">Aquatics / Track</span>
                    <p className="text-xs font-semibold mt-1">NCAA A/B Time Cuts</p>
                  </div>
                </div>

                {/* Floating Glassmorphic Badge 1 */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-orange-100 flex items-center gap-3 z-10"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                    <Medal className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">100% Clearance</div>
                    <div className="text-[10px] text-gray-500">NCAA Eligibility Center</div>
                  </div>
                </motion.div>

                {/* Floating Glassmorphic Badge 2 */}
                <motion.div 
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-orange-100 flex items-center gap-3 z-10"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">$6.5M+ Awarded</div>
                    <div className="text-[10px] text-gray-500">Athletic Grants & NIL</div>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>

          {/* Stats Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/90 backdrop-blur-md border border-orange-100 shadow-sm"
          >
            <div className="text-center p-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-600">100%</div>
              <div className="text-xs text-gray-500 font-medium mt-1">NCAA Eligibility Clearance</div>
            </div>
            <div className="text-center p-2 border-l border-gray-100">
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">40+</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Recruited Student-Athletes</div>
            </div>
            <div className="text-center p-2 border-l border-gray-100">
              <div className="text-2xl sm:text-3xl font-extrabold text-orange-600">$6.5M+</div>
              <div className="text-xs text-gray-500 font-medium mt-1">Athletic & Merit Aid</div>
            </div>
            <div className="text-center p-2 border-l border-gray-100">
              <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">200+</div>
              <div className="text-xs text-gray-500 font-medium mt-1">College Coach Network</div>
            </div>
          </motion.div>

          {/* DYNAMIC INTERACTIVE SLIDE CONTAINER (Real UI + Real Logos + Real Points) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-14 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-amber-300/80 bg-gradient-to-br from-[#F59E0B] via-[#EA580C] to-[#D97706] p-6 sm:p-10 text-white relative"
          >
            
            {/* Header in Slide */}
            <div className="text-center mb-8 sm:mb-10">
              <h2 
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-wide drop-shadow-md"
                style={{ fontFamily: '"Times New Roman", Georgia, serif' }}
              >
                Turn Your Sport Into Admission
              </h2>
            </div>

            {/* Two-Column Slide Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: What Uni Discovery helps with (8 Blue Cards) */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-2">
                <div className="mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold italic text-white tracking-tight drop-shadow-xs">
                    What Uni Discovery helps with
                  </h3>
                </div>

                <div className="space-y-2">
                  {slideServices.map((svc, sIdx) => (
                    <motion.div 
                      key={sIdx}
                      whileHover={{ x: 6 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2.5 rounded-lg shadow-sm border border-blue-400/40 transition-all flex flex-col justify-center cursor-default"
                    >
                      <div className="font-bold text-xs sm:text-sm tracking-wide">
                        {svc.label}:
                      </div>
                      <div className="text-[11px] sm:text-xs text-blue-100 font-normal">
                        {svc.sub}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Right Column: Top university recruiters (Real Logos Grid) */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="mb-4 text-center lg:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold italic text-white tracking-tight drop-shadow-xs">
                    Top university recruiters
                  </h3>
                </div>

                {/* Clean Logo Grid with White Card Backgrounds */}
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 shadow-inner border border-white/60 grid grid-cols-2 sm:grid-cols-3 gap-4 items-center justify-items-center">
                  
                  {slideLogos.map((logo, lIdx) => (
                    <motion.div 
                      key={lIdx}
                      whileHover={{ scale: 1.06, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-20 bg-white hover:bg-orange-50/40 rounded-xl p-2.5 flex items-center justify-center border border-gray-100 shadow-2xs hover:shadow-md transition-all group"
                      title={logo.name}
                    >
                      <Image 
                        src={logo.src}
                        alt={logo.name}
                        width={logo.width}
                        height={logo.height}
                        className="max-h-12 w-auto object-contain transition-transform group-hover:scale-105"
                      />
                    </motion.div>
                  ))}

                </div>

                {/* Subtitle Under Logos */}
                <div className="mt-4 text-center text-xs text-amber-100 font-medium">
                  Direct athletic recruitment pathways across NCAA D1, D2, D3 & Ivy League programs
                </div>

              </div>

            </div>

            {/* Bottom Bar in Slide */}
            <div className="mt-8 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/90">
              <span className="font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-200" />
                Uni Discovery Athletic Recruitment Blueprint
              </span>
              <span className="text-amber-100">Highlight Reels • NCAA Eligibility • Coach Outreach • Scholarships & NIL</span>
            </div>

          </motion.div>

        </div>
      </section>

      {/* 2. SPORTS CATERED SECTION WITH RICH IMAGERY & ANIMATED TABS */}
      <section id="sports" className="py-20 bg-slate-50 border-t border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Sport-Specific Recruitment
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Recruitment Pathways by Sport
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Every collegiate sport has distinct metric benchmarks, tournament circuits, and coach recruitment calendars.
            </p>
          </div>

          {/* Interactive Sports Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {sports.map((s) => {
              const IconComp = s.icon;
              const isActive = activeSport === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSport(s.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20 scale-102'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200/80'
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  <span>{s.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Sport Display */}
          <AnimatePresence mode="wait">
            {sports.map((s) => {
              if (s.id !== activeSport) return null;
              return (
                <motion.div 
                  key={s.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-200/80"
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
                    
                    {/* Left Column: Overview & Benchmarks */}
                    <div className="lg:w-7/12 space-y-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                          <s.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">{s.badge}</span>
                          <h3 className="text-2xl font-bold text-gray-900">{s.title} Recruiting</h3>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                        {s.tagline}
                      </p>

                      {/* Metric Callout */}
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs sm:text-sm font-bold text-amber-900 flex items-center gap-2">
                        <Target className="w-4 h-4 text-orange-600 shrink-0" />
                        <span>{s.metrics}</span>
                      </div>

                      <div className="space-y-3 pt-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-600" />
                          Our Key Deliverables for {s.title}:
                        </h4>
                        <ul className="space-y-2.5">
                          {s.benchmarks.map((bm, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {bIdx + 1}
                              </span>
                              <span>{bm}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column: Visual Photo + Top Varsity Programs */}
                    <div className="lg:w-5/12 space-y-5">
                      
                      {/* Sport Action Photo */}
                      <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-md border border-orange-100 group">
                        <Image 
                          src={s.image} 
                          alt={s.title} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <span className="text-xs font-bold">{s.title} Athletic Showcase</span>
                        </div>
                      </div>

                      <div className="bg-gradient-to-br from-orange-50/60 to-amber-50/60 p-5 rounded-2xl border border-orange-100 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 flex items-center gap-1.5">
                            <Trophy className="w-4 h-4 text-orange-600" /> Top Target Varsity Programs
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {s.topPrograms.map((prog, pIdx) => (
                              <span key={pIdx} className="bg-white text-gray-800 font-semibold text-xs px-2.5 py-1 rounded-lg border border-orange-200/70 shadow-2xs">
                                {prog}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white/90 border border-orange-200 text-xs text-gray-700 space-y-1">
                          <div className="font-bold text-gray-900 flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            NCAA Compliance & Clearinghouse
                          </div>
                          <p className="text-gray-600 leading-relaxed text-[11px]">
                            We assist in converting international grades, securing amateurism status, and ensuring SAT/ACT reports meet collegiate compliance.
                          </p>
                        </div>

                        <div className="pt-2">
                          <Link href="/contact">
                            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-xl text-sm shadow transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-md">
                              <span>Contact Us Today</span>
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </Link>
                        </div>
                      </div>

                    </div>

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

        </div>
      </section>

      {/* 3. WHAT UNI DISCOVERY HELPS WITH (8 Clean Pillars without broken image headers or explore buttons) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Recruitment Framework
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              What Uni Discovery Helps With
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Our 8-point comprehensive system guides student-athletes from initial evaluation to signed National Letter of Intent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatWeHelpWith.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-black text-gray-400 font-mono tracking-widest">{item.num}</span>
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.color}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-orange-600 transition-colors mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. STUDENT-ATHLETE SUCCESS SPOTLIGHTS (COMMENTED OUT) */}
      {/* 
      <section className="py-20 bg-gradient-to-b from-orange-50/50 via-white to-orange-50/30 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100/80 px-3 py-1 rounded-full">
              Athlete Spotlights
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Recruited Student-Athletes
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Meet some of our athletes now competing in NCAA Division I and the Ivy League.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {studentAthleteSpotlights.map((student, sIdx) => (
              <motion.div
                key={sIdx}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-6 shadow-lg border border-orange-100 flex flex-col justify-between relative"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-orange-400">
                      <Image 
                        src={student.image} 
                        alt={student.name} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base">{student.name}</h3>
                      <p className="text-xs text-orange-600 font-semibold">{student.sport}</p>
                      <div className="inline-block mt-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200">
                        {student.scholarship}
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-xl mb-4 border border-gray-100 text-xs font-bold text-gray-800 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>Recruited: {student.school}</span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed italic">
                    "{student.quote}"
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center gap-1 text-amber-500 text-xs">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="text-gray-400 ml-1 text-[11px]">Verified Recruited Athlete</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
      */}

      {/* 5. TOP UNIVERSITY RECRUITERS DIRECTORY */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-900 to-slate-950 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3.5 py-1 rounded-full border border-amber-800/60">
              Top Recruiters Network
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Top University Athletic Recruiters
            </h2>
            <p className="mt-3 text-base text-gray-300">
              Recruiting student-athletes into the world’s most prestigious athletic programs and academic institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topRecruiters.map((school, sIdx) => (
              <motion.div 
                key={sIdx}
                whileHover={{ scale: 1.02 }}
                className="bg-slate-800/80 hover:bg-slate-800 rounded-2xl p-5 border border-slate-700/80 shadow-md hover:border-amber-500/50 transition-all group"
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-2xl p-2 bg-slate-700/60 rounded-xl">{school.logo}</span>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                      {school.name}
                    </h3>
                    <p className="text-xs text-amber-300/80 font-medium mt-0.5">{school.division}</p>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      Key Sports: {school.focus}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. 5-STAGE RECRUITMENT FUNNEL */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
              The Path to Recruitment
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
              The 5-Stage Recruitment Funnel
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Navigating coach communications and admissions milestones strategically.
            </p>
          </div>

          <div className="space-y-6">
            {recruitmentFunnel.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-sm flex flex-col md:flex-row gap-5 items-start"
              >
                <div className="md:w-36 shrink-0">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-orange-50 text-orange-600 border border-orange-200">
                    {step.step}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. NCAA DIVISIONS COMPARISON */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Understanding College Athletics
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
              NCAA Division Breakdown & Scholarships
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Division 1 */}
            <motion.div whileHover={{ y: -4 }} className="bg-slate-50 rounded-2xl p-6 border border-gray-200">
              <span className="text-xs font-bold uppercase text-blue-700 bg-blue-100 px-2.5 py-1 rounded-full">Division I</span>
              <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">Elite Competition & Full/Partial Aid</h3>
              <p className="text-xs text-gray-600 mb-4">Highest level of athletic competition with athletic scholarships available for headcount & equivalency sports.</p>
              <ul className="text-xs text-gray-700 space-y-2">
                <li>• <strong>Scholarships:</strong> Full & partial athletic aid</li>
                <li>• <strong>Commitment:</strong> 20–30+ hrs/week</li>
                <li>• <strong>Examples:</strong> Stanford, UCLA, Texas, Duke</li>
              </ul>
            </motion.div>

            {/* Ivy League (D1) */}
            <motion.div whileHover={{ y: -4 }} className="bg-orange-50/50 rounded-2xl p-6 border border-orange-200 ring-2 ring-orange-400/20">
              <span className="text-xs font-bold uppercase text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full">Ivy League (D1)</span>
              <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">Elite Academics + Recruited Athlete Status</h3>
              <p className="text-xs text-gray-600 mb-4">Division I competition with strict Academic Index (AI) requirements. 100% need-based financial aid.</p>
              <ul className="text-xs text-gray-700 space-y-2">
                <li>• <strong>Scholarships:</strong> Need-based financial aid</li>
                <li>• <strong>Recruitment:</strong> Likely Letters & Coach slots</li>
                <li>• <strong>Examples:</strong> Harvard, Yale, Princeton, Columbia</li>
              </ul>
            </motion.div>

            {/* Division 3 */}
            <motion.div whileHover={{ y: -4 }} className="bg-slate-50 rounded-2xl p-6 border border-gray-200">
              <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">Division III</span>
              <h3 className="text-lg font-bold text-gray-900 mt-3 mb-2">High Academics & Balanced Athletics</h3>
              <p className="text-xs text-gray-600 mb-4">No athletic scholarships, but top merit & need-based aid with competitive recruitment support.</p>
              <ul className="text-xs text-gray-700 space-y-2">
                <li>• <strong>Scholarships:</strong> Merit & need-based grants</li>
                <li>• <strong>Commitment:</strong> 15–20 hrs/week</li>
                <li>• <strong>Examples:</strong> MIT, NYU, Amherst, Williams, Tufts</li>
              </ul>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
              Student-Athlete Recruitment FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, fIdx) => (
              <div 
                key={fIdx}
                className="border border-gray-200/80 rounded-2xl overflow-hidden transition-all bg-white"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === fIdx ? null : fIdx)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-900 hover:text-orange-600 transition-colors text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0 ml-4 ${openFaq === fIdx ? 'rotate-180 text-orange-600' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === fIdx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CTA BANNER WITH STADIUM BACKGROUND */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <Image 
            src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1600&q=80"
            alt="Collegiate Athletics Stadium"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-orange-100 mb-5 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start Your Recruitment Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Get Evaluated by Our Athletic Recruitment Specialists
          </h2>
          <p className="text-base sm:text-lg text-orange-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Submit your sport, verified stats, tournament history, and academic scores for a personalized recruitment roadmap.
          </p>
          <Link href="/contact">
            <motion.button 
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="bg-white text-orange-700 hover:bg-orange-50 font-extrabold py-4 px-10 rounded-full shadow-2xl transition-all text-sm sm:text-base cursor-pointer"
            >
              Contact Us Today
            </motion.button>
          </Link>
        </div>
      </section>

    </div>
  );
}

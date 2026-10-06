'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Music, 
  Theater, 
  Palette, 
  Sparkles, 
  Video, 
  FileText, 
  Award, 
  CheckCircle2, 
  ChevronDown, 
  ArrowRight, 
  Star, 
  GraduationCap, 
  Layers, 
  BookOpen, 
  Users, 
  ShieldCheck 
} from 'lucide-react';

export default function PerformingArtsClient() {
  const [activeTab, setActiveTab] = useState('music');
  const [openFaq, setOpenFaq] = useState(null);

  // Exact 8 Points from Reference Slide
  const slideServices = [
    { label: 'Audition Tape Editing / Guidance', sub: 'School specific prescreens' },
    { label: 'Artist Resume Curation', sub: 'Training, shows, exhibits' },
    { label: 'Grades and Exams Suggestion', sub: 'ABRSM, Trinity, LAMDA' },
    { label: 'Audition Coaching', sub: 'Mock auditions, feedback' },
    { label: 'Portfolio Development', sub: 'Concept, curation & SlideRoom' },
    { label: 'Artist Statement Editing', sub: 'The story behind the work' },
    { label: 'Competitions', sub: 'Festivals, juried awards' },
    { label: 'Scholarships', sub: 'Talent and merit awards' }
  ];

  // Authentic Conservatory & University Logos
  const slideLogos = [
    { name: 'NYU Tisch School of the Arts', src: '/images/logos/nyu-tisch.svg', width: 140, height: 42 },
    { name: 'The Juilliard School', src: '/images/logos/juilliard.svg', width: 72, height: 72 },
    { name: 'UAL: Central Saint Martins', src: '/images/logos/ual-csm.svg', width: 140, height: 42 },
    { name: 'Berklee College of Music', src: '/images/logos/berklee.svg', width: 72, height: 72 },
    { name: 'Royal Academy of Music', src: '/images/logos/royal-academy.svg', width: 72, height: 72 },
    { name: 'Yale School of Art & Drama', src: '/images/collegelogo/yale.png', width: 68, height: 68 },
    { name: 'Harvard University', src: '/images/collegelogo/harvard.png', width: 68, height: 68 },
    { name: 'Brown University', src: '/images/logos/brown.svg', width: 110, height: 42 },
    { name: 'Columbia University', src: '/images/collegelogo/columbia.png', width: 68, height: 68 },
    { name: 'University of Oxford', src: '/images/collegelogo/oxford.png', width: 68, height: 68 }
  ];

  const disciplines = [
    {
      id: 'music',
      title: 'Music & Composition',
      icon: Music,
      badge: 'Classical & Contemporary',
      image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
      tagline: 'Classical Performance, Contemporary Music, Jazz, Music Production & Scoring',
      schools: ['The Juilliard School', 'Berklee College of Music', 'Royal Academy of Music', 'Curtis Institute', 'Eastman School of Music', 'Manhattan School of Music'],
      academicPillars: ['Harvard / Berklee Dual Degree', 'Columbia / Juilliard Exchange', 'Yale School of Music', 'Oxford Faculty of Music'],
      prepAreas: [
        'Repertoire selection balancing standard audition repertoire and personal artistic voice',
        'Multi-angle audio/visual prescreen recording guidance with studio-grade acoustic standards',
        'ABRSM & Trinity Grade 8 / DipABRSM exam milestone planning',
        'Ear training, sight-reading, and theory exam coaching for conservatory admissions'
      ]
    },
    {
      id: 'theatre',
      title: 'Theatre & Musical Theatre',
      icon: Theater,
      badge: 'BFA & BA Acting',
      image: 'https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=900&q=80',
      tagline: 'Acting, Musical Theatre, Stage Directing, Playwriting & Dramaturgy',
      schools: ['NYU Tisch School of the Arts', 'Yale School of Drama', 'Carnegie Mellon School of Drama', 'LAMDA (UK)', 'RADA (UK)', 'Juilliard Drama'],
      academicPillars: ['Northwestern University', 'Brown University', 'University of Southern California (USC)', 'Columbia University'],
      prepAreas: [
        'Classical (Shakespeare/Jacobean) and Contemporary monologue selection & coaching',
        '16-bar and 32-bar musical theatre vocal cut curation with accompaniment tracks',
        'Dance prescreen video choreography, staging, and slate recording',
        'Unified Auditions (Chicago, NYC, LA) interview preparation and mock panels'
      ]
    },
    {
      id: 'dance',
      title: 'Dance & Choreography',
      icon: Users,
      badge: 'Ballet & Contemporary',
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
      tagline: 'Classical Ballet, Contemporary, Commercial Dance, Choreography & Somatics',
      schools: ['Juilliard Dance', 'NYU Tisch Dance', 'SUNY Purchase', 'Trinity Laban (UK)', 'The Place / London Contemporary', 'USC Kaufman'],
      academicPillars: ['Fordham / Ailey BFA', 'Barnard / Columbia Dance', 'Duke University', 'Bennington College'],
      prepAreas: [
        'Technique demonstration videos (Barre, Center, Variations, Adagio & Allegro)',
        'Contemporary solo and improvisation reel filming adhering to school-specific prescreen slates',
        'Physical conditioning logs, masterclasses, and summer intensive auditions (Juilliard, Ailey, Bates)',
        'Dance resume formatting showcasing repertoire, choreographers, and performance roles'
      ]
    },
    {
      id: 'finearts',
      title: 'Fine Arts & Visual Arts',
      icon: Palette,
      badge: 'BFA & BA Studio Art',
      image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80',
      tagline: 'Painting, Sculpture, Printmaking, Photography, Mixed Media & Installation',
      schools: ['Central Saint Martins (UAL)', 'Slade School of Fine Art', 'Rhode Island School of Design (RISD)', 'The Ruskin School (Oxford)', 'Pratt Institute', 'SAIC Chicago'],
      academicPillars: ['Yale School of Art', 'Harvard Visual & Environmental Studies', 'Cornell AAP', 'UCLA Art'],
      prepAreas: [
        '15–20 high-resolution curated portfolio pieces demonstrating conceptual depth and technical mastery',
        'Process sketchbooks, experimentation logs, and studio progress documentation',
        'Artist Statement mentorship capturing the philosophical narrative behind your body of work',
        'SlideRoom and UAL digital portal curation with optimal dimensions and contextual descriptions'
      ]
    },
    {
      id: 'design',
      title: 'Design & Architecture',
      icon: Layers,
      badge: 'B.Des & B.Arch',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
      tagline: 'Graphic Design, Product Design, Fashion, UI/UX, Interior & Architecture',
      schools: ['Parsons School of Design', 'Central Saint Martins (UAL)', 'Royal College of Art (RCA)', 'Architectural Association (AA)', 'Politecnico di Milano', 'Delft (TU Delft)'],
      academicPillars: ['Cornell University B.Arch', 'Carnegie Mellon Design', 'Cooper Union', 'Stanford Design Institute'],
      prepAreas: [
        'Human-centered design project documentation, user research, and prototyping',
        '3D architectural model making, orthographic drawings, and spatial design explorations',
        'Creative challenge submissions (e.g. Parsons Challenge, RISD Assignment)',
        'Digital presentation layouts with strong typographic hierarchy and storytelling'
      ]
    },
    {
      id: 'film',
      title: 'Film & Animation',
      icon: Video,
      badge: 'Cinematic Arts',
      image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
      tagline: 'Screenwriting, Directing, Cinematography, Animation & Digital Media',
      schools: ['USC School of Cinematic Arts', 'NYU Tisch Film & TV', 'AFI Conservatory', 'National Film & Television School (UK)', 'CalArts', 'Chapman University'],
      academicPillars: ['Columbia University Film Studies', 'UCLA TFT', 'Wesleyan Film', 'University of Texas at Austin (RTF)'],
      prepAreas: [
        'Visual sample reel (max 5 minutes) showing narrative directing and visual composition',
        'Creative portfolio: screenplay excerpts, photo essays, and short story treatments',
        'Treatment writing, loglines, director statements, and pitch decks',
        'Collaborative crew resumes documenting film festival screenings and juried laurels'
      ]
    }
  ];

  // 8 Pillars with Clean Professional Cards (No Broken Images, No Explore Service button)
  const whatWeHelpWith = [
    {
      num: '01',
      title: 'Audition Tape Editing & Guidance',
      desc: 'School-specific prescreen requirements, lighting, acoustics, camera angles, multi-take curation, and slate recordings for Juilliard, Tisch, Berklee, and UCAS Conservatoires.',
      icon: Video,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      num: '02',
      title: 'Artist Resume Curation',
      desc: 'Expert structuring of your performance history, masterclasses, productions, solo roles, gallery exhibits, teacher references, and certified training hours.',
      icon: FileText,
      color: 'bg-purple-50 text-purple-600 border-purple-200'
    },
    {
      num: '03',
      title: 'Grades & Exams Suggestion',
      desc: 'Strategic roadmap for internationally recognized credentials including ABRSM Grades 1–8 & Diplomas, Trinity College London exams, and LAMDA certifications.',
      icon: Award,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200'
    },
    {
      num: '04',
      title: 'Audition Coaching & Mock Panels',
      desc: '1-on-1 monologue coaching, vocal cut prep, sight-reading drills, and rigorous mock audition panels with veteran faculty to master live and virtual interviews.',
      icon: Theater,
      color: 'bg-rose-50 text-rose-600 border-rose-200'
    },
    {
      num: '05',
      title: 'Portfolio Development & SlideRoom',
      desc: 'Curating 15–20 standout original works with developmental sketchbooks, observational studies, digital layout design, and SlideRoom metadata optimization.',
      icon: Palette,
      color: 'bg-amber-50 text-amber-600 border-amber-200'
    },
    {
      num: '06',
      title: 'Artist Statement Editing',
      desc: 'Crafting compelling, authentic essays that communicate the personal backstory, aesthetic philosophy, and artistic inquiry powering your portfolio or performance.',
      icon: BookOpen,
      color: 'bg-indigo-50 text-indigo-600 border-indigo-200'
    },
    {
      num: '07',
      title: 'Competitions & Juried Awards',
      desc: 'Positioning for top national and international festivals, YoungArts, juried gallery showcases, concerto competitions, and international film festivals.',
      icon: Star,
      color: 'bg-yellow-50 text-yellow-700 border-yellow-200'
    },
    {
      num: '08',
      title: 'Talent & Merit Scholarships',
      desc: 'Maximizing institutional merit scholarships, talent awards, conservatory fellowships, and endowment grants to make world-class arts education affordable.',
      icon: GraduationCap,
      color: 'bg-teal-50 text-teal-600 border-teal-200'
    }
  ];

  const studentAdmitSpotlights = [
    {
      name: 'Vaani Yadav',
      discipline: 'Art & Material Exploration',
      school: 'Comprehensive Fine Arts & Spatial Design Portfolio',
      badge: 'Material Studies & Slabbing Technique',
      image: '/images/testimonial/vaani_yadav.png',
      projects: [
        'Art in Architecture: Musical Pillars of Hampi',
        'Clay Architectural Relief (Slabbing Technique)',
        'Jharokha in a Bloom (Rajasthani Interior)',
        'Plaster of Paris (POP) Carving & Cappadocia',
        'Mandala Dot Art (32x32 Acrylic on Canvas)',
        'Crochet Table Ensemble & Material Studies'
      ],
      quote: 'Uni Discovery guided me through every phase of my portfolio development—from studying the acoustic pillars of Hampi and architectural clay slabbing to material exploration with plaster, ceramic, and textiles.'
    },
    {
      name: 'Siddhant Garg',
      discipline: 'Interior Architecture & Spatial Design',
      school: 'IIAD / Kingston University & Lingaya’s University',
      badge: 'Spatial Planning & Placemaking',
      image: '/images/testimonial/siddhant_garg.png',
      projects: [
        'Sunder Nursery Heritage Placemaking',
        'MCD Pink Toilet Vasant Vihar Project',
        'Ying Yang Ergonomic Furniture Design',
        'Biophilic Bliss (DIY Hydroponics Space)',
        'Tollygunge Library & Commercial Lounge'
      ],
      quote: 'Uni Discovery’s mentorship on spatial planning, construction sets, and placemaking for live projects like Sunder Nursery and the Pink Toilet initiative helped me build an industry-leading interior architecture profile.'
    }
  ];

  const topSchools = [
    { name: 'NYU Tisch School of the Arts', location: 'New York, USA', focus: 'Drama, Film, Musical Theatre, Game Design', logo: '🎭' },
    { name: 'Central Saint Martins (UAL)', location: 'London, UK', focus: 'Fashion, Fine Art, Product Design, Graphic Communication', logo: '🎨' },
    { name: 'The Juilliard School', location: 'New York, USA', focus: 'Music, Dance, Drama Conservatory', logo: '🎼' },
    { name: 'Berklee College of Music', location: 'Boston & Valencia', focus: 'Contemporary Music, Production, Songwriting, Film Scoring', logo: '🎸' },
    { name: 'Royal Academy of Music', location: 'London, UK', focus: 'Classical Performance, Composition, Opera', logo: '🎻' },
    { name: 'Yale School of Art & Drama', location: 'New Haven, USA', focus: 'MFA/BA Theatre, Fine Arts, Graphic Design', logo: '🏛️' },
    { name: 'Harvard University', location: 'Cambridge, USA', focus: 'Art, Film, Visual Studies & Dual-Degree with Berklee/NEC', logo: '🎓' },
    { name: 'Brown University', location: 'Providence, USA', focus: 'Open Curriculum Theatre & RISD Dual-Degree (BRDD)', logo: '🐻' },
    { name: 'Columbia University', location: 'New York, USA', focus: 'Visual Arts, Film Studies & Juilliard Exchange Program', logo: '👑' },
    { name: 'University of Oxford', location: 'Oxford, UK', focus: 'The Ruskin School of Art, Faculty of Music', logo: '📚' },
    { name: 'Rhode Island School of Design (RISD)', location: 'Providence, USA', focus: 'Fine Arts, Architecture, Illustration, Industrial Design', logo: '✨' },
    { name: 'Parsons School of Design', location: 'New York, USA', focus: 'Fashion, Communication Design, Strategic Design', logo: '📐' }
  ];

  const roadmapSteps = [
    {
      grade: 'Grade 9–10',
      title: 'Foundation & Repertoire Building',
      desc: 'Establish technical foundations, enroll in graded examinations (ABRSM/Trinity/LAMDA), build diverse sketchbooks/repertoire, and attend prestigious summer intensives (Interlochen, Tanglewood, Tisch Summer).'
    },
    {
      grade: 'Grade 11',
      title: 'Curation, Prescreens & Competitions',
      desc: 'Finalize your primary audition repertoire and 15–20 portfolio pieces. Enter international juried competitions (YoungArts, Scholastic). Film first-round prescreen tapes with professional acoustics and camera slates.'
    },
    {
      grade: 'Summer before Gr 12',
      title: 'Studio Polish & Artist Statements',
      desc: 'Conduct mock audition panels and faculty reviews. Write and refine Artist Statements and creative essays. Finalize school-specific SlideRoom uploads and prepare monologues/contrasting pieces.'
    },
    {
      grade: 'Grade 12 (Fall–Winter)',
      title: 'Submissions & Live Audition Callbacks',
      desc: 'Submit academic applications (Common App / UCAS) and prescreens by Oct–Dec deadlines. Complete live campus callbacks, Unified Auditions (Jan–Feb), and portfolio interviews.'
    }
  ];

  const faqs = [
    {
      q: 'What is the difference between a Conservatory (BFA/BM) and a Liberal Arts College (BA) in arts?',
      a: 'A BFA/BM (Bachelor of Fine Arts / Music) at conservatories like Juilliard, Berklee, or RISD dedicates 70–80% of your coursework to studio practice and performance. A BA at university programs (like Harvard, Yale, Brown, or Columbia) combines high-caliber arts training with a broad academic curriculum. We help you choose the right balance and also apply to prestigious dual-degree programs like Harvard-Berklee or Columbia-Juilliard.'
    },
    {
      q: 'What are Prescreens, and why are they critical?',
      a: 'Prescreens are preliminary video or audio submissions that conservatories and top drama/music programs require before inviting a student to a live audition. Over 60–80% of applicants are filtered out at the prescreen stage. We ensure your repertoire selection, slating, framing, lighting, acoustics, and editing strictly exceed each school’s specifications.'
    },
    {
      q: 'How does Uni Discovery help with visual art and design portfolios?',
      a: 'We evaluate your artwork across technical draftsmanship, conceptual originality, material experimentation, and sketchbook process. We guide you through digital curation on SlideRoom, ensuring your 15–20 pieces tell a cohesive artistic story and stand out to university admission juries.'
    },
    {
      q: 'Can international students get talent scholarships for arts programs?',
      a: 'Yes! Top arts institutions and conservatories award significant merit and talent-based scholarships regardless of nationality. Our students regularly secure talent grants from Berklee, NYU Tisch, SCAD, Parsons, and UK conservatoires based on audition scores and portfolio evaluations.'
    },
    {
      q: 'When should I start preparing my arts application?',
      a: 'Ideally by Grade 9 or 10 to systematically build your repertoire, process sketchbooks, and graded exam certifications. However, our intensive 6-month Prescreen & Portfolio Accelerator is also designed for Grade 11 & 12 students needing rapid curation and mock audition polishing.'
    }
  ];

  return (
    <div className="bg-white text-gray-800 selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
      
      {/* 1. HERO SECTION WITH RICH IMAGERY & FRAMER-MOTION ANIMATIONS */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-amber-500/10 via-orange-50/40 to-white">
        
        {/* Background Ambient Glows */}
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
                <Sparkles className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
                <span>Auditions • Prescreens • Portfolios • Conservatories & Ivies</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
                Turn Your Art Into <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 bg-clip-text text-transparent">Admissions</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Specialized mentoring for top global conservatories and university arts programs across <strong>Music, Theatre, Dance, Fine Arts, Design & Film</strong>.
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
                <a href="#disciplines" className="w-full sm:w-auto">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-800 font-semibold py-3.5 px-7 rounded-full border border-gray-200 shadow-xs transition-all text-base cursor-pointer"
                  >
                    Explore Disciplines
                  </motion.button>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-600 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Juilliard, Tisch & CSM Alumni Mentors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>100% Prescreen Quality Assurance</span>
                </div>
              </div>

            </motion.div>

            {/* Right Column: Dynamic Visual Image Grid with Floating Badges */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 relative">
                
                {/* Image 1: Classical / Symphony */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] group">
                  <Image 
                    src="https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=700&q=80" 
                    alt="Violin Performance Prescreen" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-orange-600/90 px-2 py-0.5 rounded">Music & Strings</span>
                    <p className="text-xs font-semibold mt-1">Juilliard & Berklee Prep</p>
                  </div>
                </div>

                {/* Image 2: Ballet & Dance */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] mt-6 group">
                  <Image 
                    src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=700&q=80" 
                    alt="Ballet and Dance Performance" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-600/90 px-2 py-0.5 rounded">Dance & Ballet</span>
                    <p className="text-xs font-semibold mt-1">Choreography Reels</p>
                  </div>
                </div>

                {/* Image 3: Theatre & Stage */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] -mt-6 group">
                  <Image 
                    src="https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?auto=format&fit=crop&w=700&q=80" 
                    alt="Theatre and Drama Stage" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-600/90 px-2 py-0.5 rounded">Theatre / BFA</span>
                    <p className="text-xs font-semibold mt-1">Monologue Coaching</p>
                  </div>
                </div>

                {/* Image 4: Fine Arts Studio */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/5] group">
                  <Image 
                    src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=700&q=80" 
                    alt="Fine Arts Studio and Painting" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-600/90 px-2 py-0.5 rounded">Visual Arts</span>
                    <p className="text-xs font-semibold mt-1">SlideRoom Portfolios</p>
                  </div>
                </div>

                {/* Floating Glassmorphic Badge 1 */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -left-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-orange-100 flex items-center gap-3 z-10"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">98% Admit Rate</div>
                    <div className="text-[10px] text-gray-500">Top Choice Conservatories</div>
                  </div>
                </motion.div>

                {/* Floating Glassmorphic Badge 2 */}
                <motion.div 
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-orange-100 flex items-center gap-3 z-10"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                    <Star className="w-5 h-5 fill-emerald-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">$4.2M+ Secured</div>
                    <div className="text-[10px] text-gray-500">Talent & Merit Awards</div>
                  </div>
                </motion.div>

              </div>
            </motion.div>

          </div>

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
                Turn Your Art Into Admission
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
                  Direct pathways to top global conservatories and university arts supplements
                </div>

              </div>

            </div>

            {/* Bottom Bar in Slide */}
            <div className="mt-8 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/90">
              <span className="font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-200" />
                Uni Discovery Arts Admissions Blueprint
              </span>
              <span className="text-amber-100">Auditions • Portfolios • Prescreens • Conservatories & Ivies</span>
            </div>

          </motion.div>

        </div>
      </section>

      {/* 2. DISCIPLINES SECTION WITH RICH IMAGES & ANIMATED TABS */}
      <section id="disciplines" className="py-20 bg-slate-50 border-t border-b border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Specialized Arts Consulting
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Admissions Mentorship by Discipline
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Select your art form to explore conservatory benchmarks, audition tapes, portfolio rubrics, and top global schools.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {disciplines.map((d) => {
              const IconComp = d.icon;
              const isActive = activeTab === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveTab(d.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20 scale-102'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200/80'
                  }`}
                >
                  <IconComp className="w-4 h-4" />
                  <span>{d.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Discipline Card */}
          <AnimatePresence mode="wait">
            {disciplines.map((d) => {
              if (d.id !== activeTab) return null;
              return (
                <motion.div 
                  key={d.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-200/80"
                >
                  <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
                    
                    {/* Left Column: Overview & Prep Pillars */}
                    <div className="lg:w-7/12 space-y-6">
                      
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                          <d.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">{d.badge}</span>
                          <h3 className="text-2xl font-bold text-gray-900">{d.title}</h3>
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                        {d.tagline}
                      </p>

                      <div className="space-y-3 pt-2">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-600" />
                          Our Key Mentorship Deliverables:
                        </h4>
                        <ul className="space-y-2.5">
                          {d.prepAreas.map((area, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm text-gray-700 bg-gray-50/70 p-3 rounded-xl border border-gray-100">
                              <span className="w-5 h-5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {aIdx + 1}
                              </span>
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                    {/* Right Column: Visual Photo + Top Programs */}
                    <div className="lg:w-5/12 space-y-5">
                      
                      {/* Discipline Photo */}
                      <div className="relative rounded-2xl overflow-hidden aspect-[16/10] shadow-md border border-orange-100 group">
                        <Image 
                          src={d.image} 
                          alt={d.title} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 text-white">
                          <span className="text-xs font-bold">{d.title} Masterclass</span>
                        </div>
                      </div>

                      {/* Top Conservatories & Universities */}
                      <div className="bg-gradient-to-br from-orange-50/60 to-amber-50/60 p-5 rounded-2xl border border-orange-100 space-y-4">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 flex items-center gap-1.5">
                            <Award className="w-4 h-4 text-orange-600" /> Top Conservatories & Specialized Colleges
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {d.schools.map((school, sIdx) => (
                              <span key={sIdx} className="bg-white text-gray-800 font-semibold text-xs px-2.5 py-1 rounded-lg border border-orange-200/70 shadow-2xs">
                                {school}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-800 mb-2 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-amber-600" /> Top University BA / Dual Degrees
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {d.academicPillars.map((univ, uIdx) => (
                              <span key={uIdx} className="bg-white text-gray-800 font-semibold text-xs px-2.5 py-1 rounded-lg border border-orange-200/70 shadow-2xs">
                                {univ}
                              </span>
                            ))}
                          </div>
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
              End-to-End Arts Admissions Framework
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              What Uni Discovery Helps With
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Our 8-point comprehensive system guides applicants from raw talent to accepted artist with substantial merit scholarships.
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

      {/* 4. STUDENT ADMIT SPOTLIGHTS */}
      <section className="py-20 bg-gradient-to-b from-orange-50/50 via-white to-orange-50/30 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100/80 px-3 py-1 rounded-full">
              Student Success Stories
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Real Student Portfolios & Design Spotlights
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Discover how our hands-on mentoring transforms architectural studies, material experiments, and craftsmanship into standout portfolios.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {studentAdmitSpotlights.map((student, sIdx) => (
              <motion.div
                key={sIdx}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 flex flex-col justify-between relative overflow-hidden group hover:border-orange-300 transition-all"
              >
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-6">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden border-2 border-orange-400 shadow-md shrink-0 bg-orange-50">
                      <Image 
                        src={student.image} 
                        alt={student.name} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full border border-orange-200 mb-2">
                        <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                        {student.badge}
                      </div>
                      <h3 className="font-extrabold text-gray-900 text-xl">{student.name}</h3>
                      <p className="text-sm text-orange-600 font-semibold mt-0.5">{student.discipline}</p>
                      <p className="text-xs text-gray-500 mt-1">{student.school}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-50/50 rounded-2xl mb-5 border border-orange-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-orange-900 mb-2 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-orange-600" />
                      Key Portfolio Explorations
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {student.projects?.map((proj, pIdx) => (
                        <span key={pIdx} className="bg-white text-gray-700 text-[11px] font-medium px-2.5 py-1 rounded-lg border border-orange-100 shadow-xs">
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic bg-gray-50/80 p-4 rounded-2xl border border-gray-100">
                    "{student.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                    <span className="text-gray-500 font-medium ml-2 text-xs">5.0 / 5.0</span>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Verified Student Work
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. TOP CONSERVATORIES & ART INSTITUTIONS DIRECTORY */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/20 via-slate-900 to-slate-950 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3.5 py-1 rounded-full border border-amber-800/60">
              Institutional Network
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Top Conservatories & Arts Colleges
            </h2>
            <p className="mt-3 text-base text-gray-300">
              Our students have received acceptances and talent grants from the world’s most selective arts faculties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topSchools.map((school, sIdx) => (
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
                    <p className="text-xs text-amber-300/80 font-medium mt-0.5">{school.location}</p>
                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                      {school.focus}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. 4-YEAR ADMISSIONS ROADMAP */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-100 px-3 py-1 rounded-full">
              Timeline to Acceptance
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
              4-Year Arts Admissions Roadmap
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Systematic milestones for auditions, prescreen recording, and portfolio reviews.
            </p>
          </div>

          <div className="space-y-6">
            {roadmapSteps.map((step, idx) => (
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
                    {step.grade}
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

      {/* 7. FAQ SECTION */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200/60">
              Got Questions?
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
              Frequently Asked Questions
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

      {/* 8. CTA BANNER WITH INSPIRING VISUAL OVERLAY */}
      <section className="relative py-20 bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white text-center overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <Image 
            src="https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1600&q=80"
            alt="Audition Stage"
            fill
            className="object-cover"
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 text-orange-100 mb-5 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for the Stage & Studio?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Build Your Standout Audition Tape & Portfolio
          </h2>
          <p className="text-base sm:text-lg text-orange-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Get your current repertoire, monologues, or visual artwork evaluated by our conservatory admissions specialists.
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

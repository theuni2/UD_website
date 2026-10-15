'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  GraduationCap, 
  Sparkles, 
  Cpu, 
  Users, 
  TrendingUp, 
  Leaf, 
  Rocket, 
  Award,
  ArrowUpRight
} from 'lucide-react';

export const studentPublications = [
  {
    id: 'saiyette',
    name: 'Saiyette',
    domain: 'STEM',
    field: 'Computer Vision & Marine AI',
    school: 'Dubai College',
    location: 'Dubai, UAE',
    title: 'Lightweight Real-Time Oil Spill Segmentation with Yolov8: A Benchmark Study for Uae Coastal Monitoring',
    journal: 'IJFMR',
    journalFull: 'International Journal For Multidisciplinary Research',
    paperUrl: 'https://www.ijfmr.com/papers/2025/6/61639.pdf',
    highlight: 'Benchmarked lightweight YOLOv8 segmentation architectures for real-time aerial coastal surveillance and automated marine oil spill containment in the UAE.',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    tagColor: 'text-blue-600 bg-blue-100/70',
    accentBorder: 'hover:border-blue-300',
    icon: Cpu,
  },
  {
    id: 'yashwini',
    name: 'Yashwini',
    domain: 'Social Science',
    field: 'Labor Economics & Behavioral Science',
    school: 'Apeejay School, Pitampura, Delhi',
    location: 'Delhi, India',
    title: 'Behavioral Insights into Discrimination in Labor Markets',
    journal: 'IOSR',
    journalFull: 'IOSR Journals (Indexed on ResearchGate)',
    paperUrl: 'https://www.researchgate.net/publication/408524401_When_Truth_Is_a_Public_Good_Strategic_Information_under_the_Provision_of_Verification_in_Social_Networks',
    highlight: 'Investigated institutional information verification and strategic social network disclosures to evaluate discrimination patterns across hiring dynamics.',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    tagColor: 'text-purple-600 bg-purple-100/70',
    accentBorder: 'hover:border-purple-300',
    icon: Users,
  },
  {
    id: 'humayl',
    name: 'Humayl',
    domain: 'STEM',
    field: 'Aerospace & Robotics Engineering',
    school: 'Dubai College',
    location: 'Dubai, UAE',
    title: 'Adapting Martian Rover Technology for Terrestrial Disaster Response and Extreme Terrains',
    journal: 'Curieux',
    journalFull: 'Curieux Academic Journal',
    paperUrl: 'https://www.curieuxacademicjournal.com/_files/ugd/99711c_359ca21b051e4a6e997d2900b4149cb6.pdf#page=446',
    highlight: 'Engineered adaptations of rocker-bogie planetary rover mobility mechanisms to optimize robotic navigation in collapsed infrastructure and disaster zones.',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    tagColor: 'text-amber-600 bg-amber-100/70',
    accentBorder: 'hover:border-amber-300',
    icon: Rocket,
  },
  {
    id: 'akshat',
    name: 'Akshat',
    domain: 'Economics',
    field: 'Development Economics & Demographics',
    school: 'Headstart Educational Academy',
    location: 'Bengaluru, India',
    title: 'Exploring the Economic and Existential Dimensions of Reverse Migration in Post-COVID India',
    journal: 'IJCRT',
    journalFull: 'International Journal of Creative Research Thoughts',
    paperUrl: 'https://ijcrt.org/viewfull.php?&p_id=IJCRT2503347',
    highlight: 'Conducted rigorous empirical analysis on labor market shocks, rural income adaptation, and demographic reallocation throughout post-pandemic India.',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    tagColor: 'text-emerald-600 bg-emerald-100/70',
    accentBorder: 'hover:border-emerald-300',
    icon: TrendingUp,
  },
  {
    id: 'siona',
    name: 'Siona',
    domain: 'Sustainability',
    field: 'ESG & Climate Risk Disclosure',
    school: 'Bal Bharti Public School',
    location: 'Delhi, India',
    title: 'Assessing Climate Risk Disclosure Quality in ESG Reporting under International Sustainability Standards Board S2: Evidence from The Coca-Cola Company and PepsiCo',
    journal: 'IJFMR',
    journalFull: 'International Journal For Multidisciplinary Research',
    paperUrl: 'https://www.ijfmr.com/research-paper.php?id=76225',
    highlight: 'Benchmarked corporate climate risk transparency against ISSB S2 frameworks, evaluating Scope 1-3 greenhouse emissions disclosure quality in consumer goods.',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
    tagColor: 'text-teal-600 bg-teal-100/70',
    accentBorder: 'hover:border-teal-300',
    icon: Leaf,
  },
];

const categories = ['All', 'STEM', 'Social Science', 'Economics', 'Sustainability'];

export default function StudentPublicationsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPublications = selectedCategory === 'All'
    ? studentPublications
    : studentPublications.filter(p => p.domain.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="publications" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-50/60 relative overflow-hidden">
      {/* Subtle decorative background elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-blue-200/20 via-indigo-100/25 to-teal-100/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold mb-4 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Peer-Reviewed Student Research</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight"
          >
            Student Research Publications
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed"
          >
            Real high school research papers mentored through Uni Discovery, published in recognized peer-reviewed international journals, and accepted into top global universities.
          </motion.p>

          {/* Quick Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 bg-white border border-gray-200/90 rounded-2xl py-3 px-6 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="text-xs sm:text-sm font-bold text-gray-800">5+ Published Papers</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-200" />
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span className="text-xs sm:text-sm font-bold text-gray-800">100% High School Authors</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-gray-200" />
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              <span className="text-xs sm:text-sm font-bold text-gray-800">Indexed & Peer-Reviewed</span>
            </div>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#011B3E] text-white shadow-md scale-105'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {cat} {cat === 'All' ? `(${studentPublications.length})` : `(${studentPublications.filter(p => p.domain.toLowerCase() === cat.toLowerCase()).length})`}
            </button>
          ))}
        </div>

        {/* Publications Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredPublications.map((pub, idx) => {
              const IconComponent = pub.icon;
              return (
                <motion.article
                  layout
                  key={pub.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${pub.accentBorder} relative overflow-hidden`}
                >
                  {/* Subtle Accent Glow on Hover */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 -z-10 pointer-events-none" />

                  <div>
                    {/* Header: Author + Domain Badge */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-[#011B3E]/5 border border-gray-100 flex items-center justify-center font-bold text-[#011B3E] text-lg shadow-inner group-hover:bg-[#011B3E] group-hover:text-white transition-colors duration-300">
                          {pub.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-gray-900">
                              {pub.name}
                            </h3>
                            <span className="text-[11px] font-semibold text-gray-400">•</span>
                            <span className="text-xs font-semibold text-gray-600">
                              {pub.domain}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-0.5">
                            <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                            <span>Student: <strong className="text-gray-700 font-semibold">{pub.school}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* Domain Badge */}
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${pub.badgeColor}`}>
                        <IconComponent className="w-3.5 h-3.5" />
                        {pub.domain}
                      </span>
                    </div>

                    {/* Paper Title */}
                    <div className="mb-4">
                      <div className="flex items-start gap-2.5">
                        <FileText className="w-5 h-5 text-blue-600 shrink-0 mt-1" />
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 leading-snug group-hover:text-blue-700 transition-colors">
                          ‘{pub.title}’
                        </h4>
                      </div>
                    </div>

                    {/* Research Summary / Abstract Snippet */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed bg-gray-50/80 p-4 rounded-2xl border border-gray-100 mb-6">
                      {pub.highlight}
                    </p>
                  </div>

                  {/* Footer Action: Verified Journal + Read Paper Button */}
                  <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-gray-700">
                        Published in <span className="text-blue-700">{pub.journal}</span>
                      </span>
                    </div>

                    <a
                      href={pub.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#011B3E] hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] group/btn cursor-pointer"
                    >
                      <span>Read Paper : Published in {pub.journal}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-[#011B3E] via-blue-900 to-[#011B3E] rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden"
        >
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-gradient from-blue-400/20 to-transparent pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800">
                Turn Curiosity into Published Research
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Publish Your Own High School Research?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
                Work 1:1 with professors from Oxford, Columbia, Harvard, and IIM Bangalore to formulate research hypotheses, draft manuscripts, and submit to peer-reviewed international journals.
              </p>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
              >
                <span>Apply for Research Mentorship</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

// Backwards-compatible named export
export { StudentPublicationsSection as IdeasToImpactSection };


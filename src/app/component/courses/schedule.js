'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronRight, Calendar } from 'lucide-react';

const CourseBox = ({ title, schedule, totalTime, weeks }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl w-full max-w-lg"
    >
      <h3 className="text-2xl font-bold text-orange-400 mb-2 text-center">{title}</h3>

      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="bg-orange-500 p-2 rounded-full">
          <Calendar className="text-white w-5 h-5" />
        </div>
        <div className="text-sm text-white">
          <p>{schedule}</p>
          <p>Total time: {totalTime}</p>
        </div>
      </div>

      <div className="space-y-2">
        {weeks.map((week, index) => (
          <div
            key={index}
            className="bg-white/10 rounded-xl overflow-hidden transition-all"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex justify-between items-center px-4 py-3 text-white hover:bg-white/20 transition"
            >
              <span className="text-left text-sm font-medium">{week.title}</span>
              {openIndex === index ? <ChevronDown /> : <ChevronRight />}
            </button>

            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-4 pb-3 text-sm text-gray-300"
              >
                {week.description}
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default function Schedule() {
  const designWeeks = [
    { title: 'Week 1: Introduction and Fundamentals', description: `● Saturday (1 hour):
● Introduction to the course and objectives.
● Basics of conceptual art and design thinking.
● Material manipulation techniques using pencil, fine liners, and acrylics.
● Human Anatomy , Live sketching` },
    { title: 'Week 2: Exploring Different Materials and Techniques', description: `● Saturday (1 hour):
● Advanced sketching and fine-liner techniques.
● Acrylic painting basics and techniques.
● Introduction to different forms of materials for conceptual art.`},
    { title: 'Week 3: Concept Development and Creative Challenges', description: `● Saturday (1 hour):
● Developing concepts and ideas from scratch.
● Creative challenges: Creating something out of scratch within 1 hour.
● Introduction to product design and user experience design.`  },
    { title: 'Week 4: Fundamental of Design', description: ` ● Saturday (1 hour):
● Understanding Elements of Design , sketching and drawing techniques. `},
    { title: 'Week 5: Specialized Design Fields', description: `● Saturday (1 hour):
● Introduction to Different Design fields such as Visual and Interaction Design ,
User Experience Design , Fashion and Lifestyle Accessory Design , Leather
Design , and more. ` },
    { title: 'Week 7: Portfolio Development – Part 1', description: `● Saturday (1-2 hours):
● Guidelines for creating a strong art and design portfolio.
● Reviewing and refining portfolio pieces.`},
    { title: 'Week 8: Portfolio Development – Part 2', description: `Saturday (1-2 hours):
● Continued work on portfolio pieces.
● Individual feedback and refinement.` },
    { title: 'Week 10: Final Portfolio Review and Counseling', description: `● Saturday (1-2 hours):
● Final portfolio review and feedback.
● Individual counseling sessions for college and their portfolio requirements.
● Final thoughts and course wrap-up.` },
  ];

  const fashionWeeks = [
    { title: 'Week 1: Basics of Fashion Figures and Features', description: `Saturday (2 hours):
● Introduction to fashion figure drawing.
● Techniques for drawing fashion faces.
● Detailed study of fashion features (eyes, nose, mouth, etc.).
● Practice exercises on drawing fashion figures and faces.` },
    { title: 'Week 2: Clothing Illustrations and Fashion Poses', description: `Saturday (2 hours):
● Drawing different types of clothing on fashion figures.
● Understanding and illustrating fashion poses.
● Techniques for drawing hands, feet, and legs.
● Practical exercises on drawing clothed figures in various poses.` },
    { title: 'Week 3: Fabric Textures and Advanced Illustrations', description: `● Saturday (2 hours):
● Introduction to different fabric textures.
● Techniques for illustrating fabric textures in drawings.
● Advanced fashion illustration techniques.
● Practical exercises on integrating fabric textures into fashion drawings.` },
    { title: 'Week 4: Final Project and Review', description: `Saturday (2 hours):
● Step-by-step guidance on creating a complete fashion illustration.
● Final project work and review.
● Presentation and critique of final projects.` },
    { title: 'Ongoing Review and Critique', description: `Around 4 hours online with multiple iterations
● Continuous review and critique of student work.
● Personalized feedback and guidance.
● Opportunity for students to ask questions and receive detailed critiques on
their progress.` },
  ];

  return (
    <section className="bg-gradient-to-tr from-[#0f172a] via-[#1e293b] to-[#0f172a] py-20 px-6">
      <div className="text-center text-white mb-12">
        <h2 className="text-4xl font-bold">Course Schedule</h2>
        <p className="text-gray-400 mt-2">Choose your path and explore your creative journey</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 max-w-7xl mx-auto">
        <CourseBox
          title="Design Course"
          schedule="Saturdays: 1 hour (option for extra 1hr)"
          totalTime="15+ hours"
          weeks={designWeeks}
        />
        <CourseBox
          title="Fashion Course"
          schedule="Saturdays: 2 hours (3–5pm)"
          totalTime="12+ hours"
          weeks={fashionWeeks}
        />
      </div>
    </section>
  );
}


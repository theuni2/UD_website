'use client';
import { motion } from 'framer-motion';

const timelineData = [
  { label: 'Step 01', heading: 'Psychometric Assessment', description:'Identify passion, skills, and interests to lay a solid foundation.' },
  { label: 'Step 02', heading: 'Mentor Matchmaking', description:'Personalized mentor pairing for one-on-one guidance and direction.' },
  { label: 'Step 03', heading: 'Passion Projects & Skill Building', description:'Develop and launch initiatives like podcasts or publications.' },
  { label: 'Step 04', heading: 'Academic Excellence', description:'Strategize with expert help to craft compelling essays and profiles.' },
];

export default function Process() {
  return (
    <div className="relative py-20 bg-gradient-to-br bg-white from-blue-50 to-white  " style={{
  backgroundImage: `
    linear-gradient(to right, rgba(229, 231, 235, 0.3) 1px, transparent 2px),
    linear-gradient(to bottom, rgba(229, 231, 235, 0.3) 1px, transparent 2px)
  `,
  backgroundSize: '20px 20px'
}}>
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-800 mb-2">Our Process</h2>
        <p className="text-lg text-gray-600">A step-by-step journey to unlock your full potential</p>
      </div>

      <div className="overflow-x-auto">
        <div className="relative flex space-x-20 min-w-max px-10 pb-10 pt-10">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-300 via-blue-500 to-blue-300 transform -translate-y-1/2 z-0" />

          {timelineData.map((item, index) => {
            const isTop = (index + 1) % 2 !== 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col z-10 items-center flex-shrink-0 ${isTop ? '' : 'flex-col-reverse'}`}
              >
                {/* Info Card */}
                <div className="bg-white shadow-xl hover:shadow-2xl transition duration-300 p-6 rounded-2xl w-64 text-center my-6 border-t-4 border-orange-500">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.heading}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                </div>

                {/* Step Circle */}
                <div className="w-20 h-20 text-xs md:text-sm rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md border-4 border-orange-500 z-20 font-semibold uppercase">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

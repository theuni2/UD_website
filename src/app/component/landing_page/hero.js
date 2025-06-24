import React from "react";
import { FaUserSecret, FaLaptopCode } from "react-icons/fa";
import { GiDiamondHard } from "react-icons/gi";
import { MdOutlineArticle } from "react-icons/md";

const features = [
  {
    icon: <FaUserSecret className="text-3xl text-black" />,
    title: " Personalized mentorship from global experts, including Ivy League professors and top university alumni",
  },
  {
    icon: <FaLaptopCode className="text-3xl text-black" />,
    title: "A real-time evaluation of your individual application profile",
  },
  {
    icon: <GiDiamondHard className="text-3xl text-black" />,
    title: "Expert-led sessions by a 2x Founder, TEDx Speaker & Columbia alum with global industry experience ",
  },
  {
    icon: <MdOutlineArticle className="text-3xl text-black" />,
    title: "Customised mentorship plans crafted around your unique academic profile, interests, and target colleges",
  },
];


// This expert counseling session will cover:

// Insider insights into the top college application process

// A real-time evaluation of your individual application profile

// Guidance on unique project ideas, with examples from successful Ivy League applicants

// Strategic planning for college applications, including standout essay samples

const ExpertCounselingSection = () => {
  return (
    <div className="  bg-gradient-to-r from-[#3B4CCA] to-[#6A0DAD] py-12 px-4 sm:px-8 lg:px-16 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8 text-center">
          This expert counseling session will cover
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="bg-white bg-opacity-10 p-4 rounded-full">
                {feature.icon}
              </div>
              <p className="text-lg leading-snug my-auto">{feature.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExpertCounselingSection;


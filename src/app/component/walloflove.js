"use client";
import Image from "next/image";

const testimonials = [
  "test1.png", "test2.png", "test3.png",
  "test4.png", "test5.png", "test6.png",
  "test7.png", "test8.png", "test9.png"
];

export default function WallOfLove() {
  return (
    <div className="bg-black text-white min-h-screen">
    {/* <div className="bg-gradient-to-br from-orange-600 via-black to-black text-white min-h-screen"> */}
      {/* Header */}
      <div className="text-center py-12">
        <h1 className="sm:text-5xl text-3xl font-extrabold tracking-wide text-white drop-shadow-lg">
          Wall Of Love <span className="text-pink-300">♡</span>
        </h1>
        <p className="text-md text-orange-200 mt-3">Messages from our students who made it!</p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {testimonials.map((img, i) => (
            <div
              key={i}
              className="bg-blue-500 rounded-2xl shadow-2xl overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
            >
              <div className="relative w-full h-[420px] sm:h-[450px]">
                <Image
                  src={`/images/testimonial/${img}`}
                  alt={`Testimonial ${i + 1}`}
                  layout="fill"
                  objectFit="contain"
                  className="p-4"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

     
    </div>
  );
}

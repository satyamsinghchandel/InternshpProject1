import React, { useState } from "react";

export default function Features() {
  const features = [
    { icon: "ri-target-line", title: "Career fit", desc: "Explore roles made for you" },
    { icon: "ri-line-chart-line", title: "Skill gap analysis", desc: "Identify the skills you need to grow" },
    { icon: "ri-graduation-cap-line", title: "Course recommend", desc: "Learn smarter with AI courses" },
    { icon: "ri-briefcase-line", title: "Real projects", desc: "Learning through hands-on experience" },
    { icon: "ri-award-line", title: "Verified portfolio", desc: "Show proof of your skill" },
  ];

  // 👇 state for controlling "Show More" toggle
  const [showAll, setShowAll] = useState(false);

  // 👇 what to render based on state
  const visibleFeatures = showAll ? features : [features[0]];

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-[2400px] mx-auto px-6 text-center flex flex-col items-center">
        {/* Heading  */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 2xl:mb-20 xl:text-[3rem] 2xl:text-[2.7vw] flex items-center justify-center gap-3">
            <div className="p-2 bg-orange-500 inline-block rounded-full"></div>
            Designed to Help You Discover, Learn, and Prove
          </h2>
          <p className="text-gray-600 text-md max-w-9xl md:text-lg mx-auto xl:text-2xl 2xl:text-[1.2vw]">
            NotRole.ai isn’t just another career tool — it’s your AI-powered learning partner that helps you grow with purpose.
          </p>
        </div>

        {/*  MOBILE VIEW  */}
        <div className="flex flex-col items-center w-full md:hidden">
          {visibleFeatures.map((f, index) => (
            <div
              key={index}
              className="bg-[#fdeeea] rounded-2xl shadow-md hover:shadow-lg
                         p-6 mb-6 w-full flex flex-col items-center justify-center
                         transition duration-300"
            >
              <div className="rounded-full bg-gradient-to-b from-gray-500 to-gray-400 p-5 mb-4">
                <i className={`${f.icon} text-5xl text-white`}></i>
              </div>
              <h3 className="font-bold mb-2 text-2xl">{f.title}</h3>
              <p className="text-gray-800 text-md mb-4">{f.desc}</p>
              <div className="px-1 bg-gray-300 rounded-full">
                <i className="ri-arrow-right-line text-gray-700 text-2xl"></i>
              </div>
            </div>
          ))}

          {/* "Show More / Show Less" button */}
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>

        {/* TABLET & LARGER  */}
        <div className="hidden md:flex md:flex-wrap md:justify-center gap-6 md:gap-10 lg:gap-10 2xl:gap-[10vw]">
          {features.map((f, index) => (
            <div
              key={index}
              className="bg-[#fdeeea] rounded-2xl shadow-md hover:shadow-lg
                         p-6 xl:p-7 2xl:p-8 flex flex-col items-center justify-between transition duration-300
                         w-full md:w-[47%] md:h-[48vw] lg:h-[40vw] lg:w-[30%] xl:w-[36rem] xl:h-[40rem]"
            >
              <div className="rounded-full bg-gradient-to-b from-gray-500 to-gray-400 p-5 xl:p-6 2xl:p-8 mb-4">
                <i className={`${f.icon} text-5xl md:text-[9vw] lg:text-[8vw] xl:text-8xl 2xl:text-8xl text-white`}></i>
              </div>
              <h3 className="font-bold mb-2 text-2xl md:text-[3.5vw] lg:text-[3vw] 2xl:text-[2vw]">{f.title}</h3>
              <p className="text-gray-800 leading-snug text-lg md:text-[2.7vw] lg:text-[2.5vw] 2xl:text-[1.5vw] mb-4">{f.desc}</p>
              <div className="px-4 py-3 bg-gray-300 rounded-full">
                <i className="ri-arrow-right-line text-gray-700 text-2xl xl:text-3xl 2xl:text-4xl"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

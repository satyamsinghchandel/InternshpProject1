import React from "react";
import Icon1 from "../assets/1stIcon.png";
import Icon2 from "../assets/2ndIcon.png";
import Icon3 from "../assets/3rdIcon.png";
import Icon4 from "../assets/4thIcon.png";
import EllipseUp from "../assets/EllipseUp.png";

const Guide = () => {
  const icons = [Icon1, Icon2, Icon3, Icon4];

  return (
    <section className="relative flex flex-col items-center justify-center py-20 px-6 overflow-hidden">
      {/* Heading + Paragraph */}
      <div className="mb-20 text-center ">
        <h2 className="text-3xl font-bold mb-10 2xl:mb-20 xl:text-[3rem] 2xl:text-[2.7vw] flex items-center justify-center gap-3">
          <div className="p-2 bg-orange-500 inline-block rounded-full"></div>
          How nxtRole.ai Guides You
        </h2>
        <p className="text-gray-600 text-md max-w-9xl md:text-lg mx-auto xl:text-2xl 2xl:text-[1.2vw]">
          Your personalized AI journey — from discovering your ideal role to
          building proof of your skills, step by step.
        </p>
      </div>

      {/* Icons + Ellipse Lines */}
      <div className="w-[80%] md:w-[100%] xl:w-[80%] relative">
        {/* Ellipse background path (behind icons) */}
        <img
          src={EllipseUp}
          alt=""
          className=" absolute top-[13%] right-[9%] w-[33vw] rotate-90 md:rotate-0 z-0 md:top-[3%] 2xl:top-0 md:left-[6%]  md:w-[25vw] opacity-100 pointer-events-none select-none"
        />
        <img
          src={EllipseUp}
          alt=""
          className="absolute z-0 top-[42%] left-[9%]  w-[33vw] -rotate-90 md:top-[60%] xl:top-[62%] md:left-[35%] xl:left-[34%]  md:w-[25vw] opacity-100 pointer-events-none select-none md:rotate-180"
        />
        <img
          src={EllipseUp}
          alt=""
          className="absolute bottom-[12%] right-[9%] w-[33vw] rotate-90 md:rotate-0 z-0 md:top-[3%] xl:top-0 md:right-[7.8%] xl:right-[5%]  md:w-[25vw] opacity-100 pointer-events-none select-none"
        />

        {/* Icons (in front of ellipse) */}
        <div className="flex flex-col md:flex-row md:h-[32vw]  justify-between items-center gap-10 md:gap-20 relative z-10">
          {icons.map((icon, index) => (
            <div
              key={index}
              className={`w-[20vw] h-[20vw] md:w-[15vw] md:h-[15vw] xl:w-[12vw] xl:h-[12vw] flex items-center justify-center rounded-full shadow-lg border border-gray-200 transition-all duration-300 ${
                index % 2 === 0
                  ? "bg-gradient-to-b from-orange-600 to-orange-200"
                  : "bg-gradient-to-t from-orange-600 to-orange-200"
              }`}
            >
              <img
                src={icon}
                alt={`Guide icon ${index + 1}`}
                className="w-10 h-10 md:w-[5vw] md:h-[5vw] object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guide;

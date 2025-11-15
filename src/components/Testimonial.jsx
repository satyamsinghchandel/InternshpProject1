import React, { useState, useRef, useEffect } from "react";
import avatar0 from "../assets/AvatarImage0.png";
import avatar1 from "../assets/AvatarImage1.png";
import avatar2 from "../assets/AvatarImage2.png";

export default function Testimonial() {
  const testimonials = [
    {
      name: "Aditi Sharma",
      role: "MCA Student",
      message:
        "Found my perfect career path in weeks. NxtRole.ai made everything clear.",
      avatar: avatar0,
    },
    {
      name: "Rahul Verma",
      role: "B.Tech Graduate",
      message:
        "Loved how it pinpointed my skill gaps and gave real project ideas.",
      avatar: avatar1,
    },
    {
      name: "Sneha Patel",
      role: "UX Designer",
      message:
        "The portfolio feature helped me land my first internship confidently.",
      avatar: avatar2,
    },
  ];

  const [current, setCurrent] = useState(0);
  const scrollRef = useRef(null);

  // Scroll to card when dot clicked
  const handleDotClick = (index) => {
    setCurrent(index);
    const container = scrollRef.current;
    if (container) {
      const cardWidth = container.clientWidth;
      container.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
    }
  };

  // Update dot when scrolling manually
  useEffect(() => {
    const container = scrollRef.current;
    const handleScroll = () => {
      const index = Math.round(container.scrollLeft / container.clientWidth);
      setCurrent(index);
    };
    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-[2400px] mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-5 2xl:mb-20 xl:text-[3rem] 2xl:text-[2.7vw] flex items-center justify-center gap-3">
          What learners say about nxtRole.ai{" "}
          <div className="p-2 bg-orange-500 inline-block rounded-full"></div>
        </h2>
        <p className="mb-16 md:mb-28 md:text-xl xl:text-2xl 2xl:text-[1.2vw] text-gray-500">
          Hear from students who discovered their ideal roles and built
          real-world projects
        </p>

        {/* Desktop view */}
        <div className="hidden lg:flex flex-nowrap overflow-x-auto scrollbar-hide justify-start gap-8 md:gap-12 lg:gap-20">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white flex-shrink-0 justify-between gap-5 w-full border border-orange-500 border-t-[8px]
                         md:w-[20rem] lg:w-[27rem] lg:h-[30rem] xl:w-[28rem]  2xl:w-[43rem]
                         md:h-[24rem] xl:h-[33rem] 2xl:h-[50rem]
                         rounded-2xl shadow-md hover:shadow-lg
                         p-6 xl:p-8 flex flex-col items-center transition duration-300"
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 xl:w-32 xl:h-32 2xl:w-[20rem] 2xl:h-[20rem] rounded-full mb-4"
              />
              <p className="text-gray-800 text-2xl xl:text-[2rem] 2xl:text-[2.3rem] leading-relaxed">
                "{t.message}"
              </p>
              <div>
                <h3 className="font-bold text-3xl xl:text-4xl 2xl:text-5xl 2xl:mb-4">{t.name}</h3>
                <p className="text-gray-500 text-md xl:text-xl 2xl:text-3xl mb-4">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/*  Mobile Carousel */}
        <div className="flex flex-col items-center lg:hidden">
          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide w-full "
          >
            {testimonials.map((t, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full justify-between snap-center px-4"
              >
                <div className="bg-white border border-orange-500 border-t-[8px] rounded-2xl shadow-md p-6 h-[30rem] flex flex-col items-center justify-between">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-28 h-28 md:w-40 md:h-40 rounded-full mb-4"
                  />
                  <p className="text-gray-700 text-xl md:text-2xl mb-4">
                    "{t.message}"
                  </p>
                  <h3 className="font-bold text-2xl md:text-3xl">{t.name}</h3>
                  <p className="text-gray-500 text-lg md:text-xl">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center mt-6 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  current === index
                    ? "bg-orange-500 scale-110"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import arrow from "../assets/Vector.png";
import Button from "./Button";

const Lower = () => {
  return (
    <section>
      <div className="relative flex flex-col items-center justify-center md:justify-start h-[12rem] md:h-[20rem] xl:h-[20rem] 2xl:h-[25rem] w-full bg-orange-500">
        
        {/* Heading */}
        <h2
          className="
            text-white font-semibold 
            text-[7vw] md:text-[5vw] 
            text-center md:text-left
            md:absolute md:top-[25%] md:left-[35%] md:-translate-x-1/2
          "
        >
          Start Your Career Journey
        </h2>

        {/* Arrow (only visible on md and above) */}
        <img
          src={arrow}
          alt=""
          className="hidden md:block absolute top-[45%] left-[72%] -translate-x-1/2 w-[12vw] xl:w-[12vw]"
        />

        {/* Button */}
        <div
          className="
            mt-6 md:mt-0 
            md:absolute md:bottom-[20%] 2xl:bottom-[14%] 
            md:right-[-2%] md:-translate-x-1/2
          "
        >
          <Button
            children="It's free"
            bgColor="bg-white"
            textColor="text-black"
            fontSize="text-2xl md:text-[2vw]"
            width="w-[50vw] md:w-[15vw]"
            height="h-[4rem] md:h-[5rem]"
            rounded="rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Lower;

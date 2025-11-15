import heroImage from "../assets/heroimg.png";
import Button from "./Button";

export default function HeroSection() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center py-12 px-5 max-w-[2400px] mx-auto w-full">
      
      {/* Left - text and CTA */}
      <div className="flex-1 flex flex-col items-center md:items-start md:basis-[65%] text-center md:text-left px-6 md:px-0">
        <div className="flex flex-col justify-between gap-8 md:gap-5 lg:gap-[3vw] w-full md:w-auto items-center md:items-start">

          <h1 className="text-2xl sm:text-3xl md:text-[4vw]  lg:text-[4.2vw] font-bold leading-snug md:leading-normal">
            <span className="block">Don't just learn</span>
            <span className="block text-orange-400">Prove what you can do</span>
          </h1>

          <p className="mt-4 sm:mt-5 w-[90%] sm:w-[80%] md:w-[90%] text-gray-700 text-[14px] sm:text-[15px] md:text-[1.8vw]  lg:text-[1.3vw] text-center md:text-left leading-relaxed md:leading-loose">
            Discover your ideal career path with AI. Get personalized insights,
            identify skill gaps, and build proof of your abilities — all in one
            place.
          </p>

          <Button children={"See My Skill Match"} fontSize="sm:text-sm md:text-[1.5vw] lg:text-[1.2vw]" padding="px-3 md:px-[1.3vw] py-[1vw] lg:py-[1.2vw] lg:px-[2vw]" textColor="text-black" border="border border-black"/>

        </div>
      </div>

      {/* Right - image */}
      <div className="flex-1 md:basis-[35%] flex justify-center md:justify-end mb-8 md:mb-0">
        <img
          src={heroImage}
          alt="Student in orange sweater pointing with backpack"
          className="w-4/5 sm:w-3/5 md:w-full max-w-sm md:max-w-none object-contain rounded-xl transition-all duration-300"
        />
      </div>

    </section>
  );
}

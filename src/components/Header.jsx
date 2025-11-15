import React, { useState } from "react";
import Button from "./Button.jsx";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-3">
      <nav className="max-w-[2400px] mx-auto px-4 md:px-5 py-6 flex justify-between items-center lg:px-10">
        {/* Logo */}
        <div className="text-xl lg:text-3xl 2xl:text-5xl font-bold text-black">
          nxt.<span className="text-orange-500">Role</span>.AI
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-8 text-gray-500 text-sm lg:text-base xl:text- 2xl:text-2xl font-medium">
          <li>
            <a href="#how-it-works" className="hover:text-orange-600 transition-colors duration-300">
              How it works
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-orange-600 transition-colors duration-300">
              Features
            </a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-orange-600 transition-colors duration-300">
              Testimonials
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-orange-600 transition-colors duration-300">
              About
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger & Button */}
        <div className="flex items-center space-x-4">
          <button className="hidden md:inline-block font-semibold px-4 py-2 lg:px-5 lg:py-3 xl:px-6 xl:py-4 2xl:px-7 2xl:py-5 border border-black rounded-full text-black lg:text-base xl:text-lg 2xl:text-xl hover:bg-orange-500 hover:border-none hover:text-white transition-all duration-300">
            Start my journey
          </button>

          <button
            className="md:hidden text-3xl text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            <i className={isOpen ? "ri-close-line" : "ri-menu-line"}></i>
          </button>
        </div>
      </nav>

      {/* Mobile Nav with Smooth Transition */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out bg-white px-6 ${
          isOpen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 text-gray-600 text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-medium">
          <li>
            <a href="#how-it-works" className="hover:text-orange-600 transition-colors duration-300">
              How it works
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-orange-600 transition-colors duration-300">
              Features
            </a>
          </li>
          <li>
            <a href="#testimonials" className="hover:text-orange-600 transition-colors duration-300">
              Testimonials
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-orange-600 transition-colors duration-300">
              About
            </a>
          </li>
          <li>
            <Button children={"Start Your Journey"} fontSize="text-sm" textColor = "text-black" border="border border-black" bgColor="bg-white" hoverColor="hover:bg-gray-200"/>
          </li>
        </ul>
      </div>
    </header>
  );
}

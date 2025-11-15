import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="text-white py-10 md:py-14">
      <section className="max-w-[2400px] mx-auto flex flex-col md:flex-row justify-between items-start px-6 md:px-6 gap-10 text-center md:text-left">
        {/* Left Section */}
        <div className="w-full md:w-auto">
          <h3 className="text-4xl 2xl:text-5xl font-bold mb-3 text-black">
            nxt<span className="text-orange-500">Role</span>.AI
          </h3>
        </div>

        {/* Right Section */}
        <div
          className="
    flex 
    flex-wrap 
    justify-between md:justify-between  /* left align on small, spaced on larger */
    
    text-left                         /* make text left-aligned */
    sm:text-xl text-[14px] 
    w-full  
    md:w-[60%]  
    md:flex-nowrap  
    md:gap-20 
    text-gray-500 
    lg:text-2xl 2xl:text-3xl 
    font-semibold
  "
        >
          <div>
            <p className="font-semibold text-black mb-3">Company</p>
            <p className="hover:text-orange-500 cursor-pointer">About</p>
            <p className="hover:text-orange-500 cursor-pointer">Features</p>
            <p className="hover:text-orange-500 cursor-pointer">Testimonials</p>
            <p className="hover:text-orange-500 cursor-pointer">How it works</p>
          </div>

          <div>
            <p className="font-semibold text-black mb-3">Legal</p>
            <p className="hover:text-orange-500 cursor-pointer">Privacy</p>
            <p className="hover:text-orange-500 cursor-pointer">
              Terms of Service
            </p>
            <p className="hover:text-orange-500 cursor-pointer">Site map</p>
          </div>

          <div>
            <p className="font-semibold text-black mb-3">Support</p>
            <p className="hover:text-orange-500 cursor-pointer">Help center</p>
          </div>
        </div>
      </section>

      {/* Bottom Line */}
      <div className="max-w-[2400px] mx-auto mt-10 border-t  pt-5 px-6">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-center text-gray-500 text-sm gap-4">
          {/* Social Icons */}
          <div className="flex gap-5 text-2xl">
            <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
            <FaInstagram className="hover:text-orange-500 cursor-pointer" />
            <FaTwitter className="hover:text-orange-500 cursor-pointer" />
            <FaLinkedinIn className="hover:text-orange-500 cursor-pointer" />
            <FaYoutube className="hover:text-orange-500 cursor-pointer" />
          </div>

          {/* Copyright */}
          <p className="text-center lg:text-right">
            © {new Date().getFullYear()} nxtRole.AI — All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

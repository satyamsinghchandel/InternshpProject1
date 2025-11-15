import React from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Guide from "./components/Guide.jsx";
import Features from "./components/Features.jsx";
import Testimonial from "./components/Testimonial.jsx";
import Lower from "./components/Lower.jsx";
import Footer from "./components/Footer.jsx";
import Banner from "./components/Banner.jsx";
const App = () => {
  return (
    <main className="w-full  mx-auto px-0 py-0 bg-white text-black min-h-screen flex flex-col">
      <Header />
      <Hero/>
      <Banner/>
      <Guide/>
      <Features/>
      <Testimonial/>
      <Lower/>
      <Footer/>
    </main>
  );
};

export default App;

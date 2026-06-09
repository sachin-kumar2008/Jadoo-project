import React from "react";
import heroImg from "../assets/image.png"; 

const PlayIcon = ({ className = "", size = 20 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor" // currentColor se parent ka color lega
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

const HeroSection = () => {
  return (
    <section className="w-full min-h-screen bg-[#f8f8f8] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row items-center justify-between">

        <div className="w-full lg:w-1/2 z-10">
          <p className="text-[#ff6b4a] uppercase font-semibold tracking-wide mb-5">
            Best Destinations Around The World
          </p>

          <h1 className="text-[42px] md:text-[60px] lg:text-[78px] leading-tight font-bold text-[#1f2554]">
            Travel, enjoy <br />
            and live a new <br />
            and full life
          </h1>

          <p className="text-gray-500 mt-6 max-w-lg leading-8">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen it engrossed listening. Park gate
            sell they west hard for the.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 mt-10">
            <button className="bg-yellow-500 hover:bg-yellow-600 transition px-8 py-4 rounded-xl text-white font-medium shadow-lg">
              Find out more
            </button>

            <div className="flex items-center gap-4 cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-[#ff7a59] flex items-center justify-center shadow-lg text-white">
                <PlayIcon size={20} /> {/* ✅ text-white se color milega */}
              </div>
              <span className="text-gray-600 font-medium">Play Demo</span>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 relative flex justify-center mt-16 lg:mt-0">
          <div className="absolute w-[600px] h-[600px] bg-[#f3e4d1] rounded-full top-[-120px] right-[-120px] z-0"></div>

          {/* ✅ Bug Fix — sirf heroImg use karo */}
          <img
            src={heroImg}
            alt="Traveller hero image"
            className="relative z-10 w-full max-w-[550px] object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
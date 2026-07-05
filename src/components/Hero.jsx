import React from "react";
import profile from "../assets/profileimage.jpeg";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="w-1/2">
          <p className="text-blue-600 font-semibold text-lg">👋 Hi, I'm</p>

          <h1 className="text-5xl font-bold mt-3">Harsh Patel</h1>

          <h2 className="text-2xl text-gray-600 mt-4">
            Frontend React Developer
          </h2>

          <p className="text-gray-500 mt-6 leading-7">
            I build modern and responsive websites using Frontend and Backend.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Hire Me
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white">
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-1/2 flex justify-center">
          <img
            src={profile}
            alt="Harsh Patel"
            className="rounded-full w-xl h-140 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;

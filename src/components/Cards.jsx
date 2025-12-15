import React from 'react';
import { motion } from "framer-motion";

function Cards({ openAuthModal }) {
  return (
    <div data-scroll data-scroll-speed="-0.08" className="w-full bg-[#3D2352] py-12 md:py-20 px-6 sm:px-8 md:px-20 border-t-1 border-zinc-900">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* doLittle Card */}
        <div className="relative h-64 sm:h-80 md:h-96 bg-[#5E4675] rounded-xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-['Founders_Grotesk'] text-[#3D2352] font-bold">
            doLittle.
          </h1>
          <motion.button
            onClick={openAuthModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-4 right-4 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-[#3D2352] text-white text-sm md:text-base font-semibold hover:bg-[#2A1A3C] transition-all cursor-pointer shadow-lg"
          >
            Get Started
          </motion.button>
        </div>

        {/* Clutch Card */}
        <div className="relative h-64 sm:h-80 md:h-96 bg-[#5E4675] rounded-xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-['Founders_Grotesk'] text-[#3D2352] font-bold">
            Clutch
          </h1>
          <motion.button
            onClick={openAuthModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-6 right-6 px-6 py-3 rounded-full bg-[#3D2352] text-white text-sm md:text-base font-semibold hover:bg-[#2A1A3C] transition-all cursor-pointer shadow-lg"
          >
            Get Started
          </motion.button>
        </div>

        {/* SuperHands Card - Full Width */}
        <div className="relative md:col-span-2 h-64 sm:h-80 md:h-96 bg-[#5E4675] rounded-xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow duration-300">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-['Founders_Grotesk'] text-[#3D2352] font-bold">
            SuperHands
          </h1>
          <motion.button
            onClick={openAuthModal}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-6 right-6 px-6 py-3 rounded-full bg-[#3D2352] text-white text-sm md:text-base font-semibold hover:bg-[#2A1A3C] transition-all cursor-pointer shadow-lg"
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default Cards;
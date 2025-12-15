import { motion } from 'framer-motion';
import React from 'react';
import { FaArrowUpLong } from "react-icons/fa6";

function LandingPage({ openAuthModal }) {
  return (
    <div className="w-full min-h-screen bg-zinc-900 pt-20 md:pt-2 text-white flex flex-col justify-center">
      <div className="textstructure mt-16 md:mt-32 px-6 md:px-12">
        {["Modern Maids.", "Modern", "Homes."].map((item, index) => {
          return (
            <div className="masker" key={index}>
              <div className="w-fit flex items-end overflow-hidden">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "clamp(60px, 8vw, 120px)" }}
                    transition={{ ease: [0.65, 0, 0.35, 1], duration: 1 }}
                    className="mr-3 md:mr-[1vw] rounded-md mb-2 h-13 md:h-[5.2vw] relative bg-[#8A2BE2]"
                    style={{ width: "clamp(60px, 8vw, 120px)" }}
                  ></motion.div>
                )}
                <h1 className="uppercase text-[15vw] md:text-[9vw] leading-[13vw] md:leading-[7.5vw] font-['Founders_Grotesk'] font-semibold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="border-t-[1px] border-zinc-800 mt-12 md:mt-24 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0 px-6 sm:px-8 md:px-12 py-6 md:py-4">
        <div className="flex flex-col md:flex-row gap-3 md:gap-8">
          <p className="text-sm md:text-base font-light tracking-tight">
            From Messy To Magnificent
          </p>
          <p className="text-sm md:text-base font-light tracking-tight">
            Get Cleaned
          </p>
        </div>
        <div className="start flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <button
            onClick={openAuthModal}
            className="w-full sm:w-auto px-6 sm:px-8 md:px-10 py-3 md:py-2 border-[1px] rounded-full border-zinc-500 hover:bg-[#8A2BE2] hover:border-[#8A2BE2] transition-all duration-300 ease-in-out cursor-pointer"
          >
            <div className="uppercase text-sm md:text-base font-light tracking-tight text-center sm:text-left">
              Get Started
            </div>
          </button>
          
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
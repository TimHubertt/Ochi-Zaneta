import { motion } from 'framer-motion'
import React from 'react'

function Marquee() {
  return (
    <div data-scroll data-scroll-speed=".01" className="w-full rounded-tl-3xl rounded-tr-3xl py-6 sm:py-8 md:py-10 bg-[#3D2352]">
      <div className="text border-t-1 border-b-1 border-zinc-400 pb-2 sm:pb-3 flex whitespace-nowrap overflow-hidden">
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
          className="text-[20vw] sm:text-[18vw] md:text-[17vw] pr-10 sm:pr-20 md:pr-30 leading-none font-['Founders_Grotesk']">
          Zaneta
        </motion.h1>
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
          className="text-[20vw] sm:text-[18vw] md:text-[17vw] pr-10 sm:pr-20 md:pr-30 leading-none font-['Founders_Grotesk']">
          Zaneta
        </motion.h1>
        <motion.h1
          initial={{ x: "0" }}
          animate={{ x: "-100%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 3 }}
          className="text-[20vw] sm:text-[18vw] md:text-[17vw] pr-10 sm:pr-20 md:pr-30 leading-none font-['Founders_Grotesk']">
          Zaneta
        </motion.h1>
      </div>
    </div>
  )
}

export default Marquee
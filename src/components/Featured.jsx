import { motion, useAnimation } from 'framer-motion';
import React from 'react';

function Featured() {
  const cards = [useAnimation(), useAnimation(), useAnimation(), useAnimation()];

  const handleHover = (index) => {
    cards[index].start({ y: "0%" });
  };

  const handleHoverEnd = (index) => {
    cards[index].start({ y: "100%" });
  };

  return (
    <div data-scroll data-scroll-section className="w-full py-12 md:py-20">
      <div className="w-full px-6 md:px-20 border-b-2 border-zinc-700 pb-12 md:pb-20">
        <h1 className="text-5xl md:text-7xl font-['Neue_Montreal'] leading-tight tracking-tight text-center">
          What we do
        </h1>
      </div>
      
      <div className="px-6 md:px-20">
        {/* First Row */}
        <div className="cards w-full flex flex-col md:flex-row gap-6 md:gap-10 mt-8 md:mt-10">
          <motion.div
            onHoverStart={() => handleHover(0)}
            onHoverEnd={() => handleHoverEnd(0)}
            className="cardcontainer relative rounded-xl w-full md:w-1/2 h-64 sm:h-80 md:h-[50vh] lg:h-[75vh]"
          >
            <h1 className="hidden lg:flex absolute overflow-hidden text-9xl whitespace-nowrap z-[9] leading-none font-['Founders_Grotesk'] tracking-normal left-full top-[15vw] -translate-x-1/2">
              {"Elevating".split('').map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[0]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img className="w-full h-full object-cover" src="/home.png" alt="Project 1" />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg lg:hidden">
              <p className="text-white text-lg font-['Founders_Grotesk'] font-semibold">Elevating`</p>
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(1)}
            onHoverEnd={() => handleHoverEnd(1)}
            className="cardcontainer relative w-full md:w-1/2 rounded-xl h-64 sm:h-80 md:h-[50vh] lg:h-[75vh]"
          >
            <h1 className="hidden lg:flex absolute overflow-hidden text-9xl text-[#FFF] whitespace-nowrap z-[9] leading-none font-['Founders_Grotesk'] tracking-normal right-full top-[15vw] translate-x-1/2">
              {"Experiences".split('').map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[1]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img className="w-full h-full object-cover" src="/exp.png" alt="Project 2" />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg lg:hidden">
              <p className="text-white text-lg font-['Founders_Grotesk'] font-semibold">Experiences</p>
            </div>
          </motion.div>
        </div>

        {/* Second Row */}
        <div className="cards w-full flex flex-col md:flex-row gap-6 md:gap-10 mt-6 md:mt-10">
          <motion.div
            onHoverStart={() => handleHover(2)}
            onHoverEnd={() => handleHoverEnd(2)}
            className="cardcontainer relative rounded-xl w-full md:w-1/2 h-64 sm:h-80 md:h-[50vh] lg:h-[75vh]"
          >
            <h1 className="hidden lg:flex absolute overflow-hidden text-9xl whitespace-nowrap z-[9] leading-none font-['Founders_Grotesk'] tracking-normal left-full top-[15vw] -translate-x-1/2">
              {"Things-Done".split('').map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[2]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img className="w-full h-full object-cover" src="/ads.png" alt="Project 3" />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg lg:hidden">
              <p className="text-white text-lg font-['Founders_Grotesk'] font-semibold">Things-Done</p>
            </div>
          </motion.div>

          <motion.div
            onHoverStart={() => handleHover(3)}
            onHoverEnd={() => handleHoverEnd(3)}
            className="cardcontainer relative w-full md:w-1/2 rounded-xl h-64 sm:h-80 md:h-[50vh] lg:h-[75vh]"
          >
            <h1 className="hidden lg:flex absolute overflow-hidden text-9xl text-[#FFF] whitespace-nowrap z-[9] leading-none font-['Founders_Grotesk'] tracking-normal right-full top-[15vw] translate-x-1/2">
              {"Pretty-Quick".split('').map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%" }}
                  animate={cards[3]}
                  transition={{ ease: [0.22, 1, 0.36, 1], delay: index * 0.01 }}
                  className="inline-block"
                >
                  {item}
                </motion.span>
              ))}
            </h1>
            <div className="card w-full h-full rounded-xl overflow-hidden">
              <img className="w-full h-full object-cover" src="/quick.png" alt="Project 4" />
            </div>
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg lg:hidden">
              <p className="text-white text-lg font-['Founders_Grotesk'] font-semibold">Pretty-Quick</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Featured;
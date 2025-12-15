import React, { useState, useEffect } from 'react';

function Ready({ openAuthModal }) {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMove = (x, y) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const deltaX = x - centerX;
      const deltaY = y - centerY;

      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180); // this is the correct formula
    };

    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#BCA7E8] flex flex-col items-center justify-center overflow-hidden relative px-4">
      
      {/* Big Text */}
      <h1 className="
        text-[18vw] leading-[16vw]
        sm:text-[16vw] sm:leading-[14vw]
        md:text-[14vw] md:leading-[12vw]
        lg:text-[12vw] lg:leading-[10.5vw]
        font-['Founders_Grotesk'] font-bold uppercase text-white text-center
        z-10 px-6 select-none
      ">
        Ready<br />
        to start<br />
        the Project
      </h1>

      {/* Responsive Eyes */}
      <div className="flex gap-6 md:gap-10 md:absolute md:top-1/2 md:left-1/2 md:-translate-x-[50%] md:-translate-y-[50%] z-20 mt-6 md:mt-0">
          {/* First Eye */}
                  <div className="flex items-center justify-center w-32 h-32 md:w-[15vw] md:h-[15vw] 
                        bg-white/30 backdrop-blur-md rounded-full shadow-2xl">
          <div className="relative w-20 h-20 md:w-[9.5vw] md:h-[9.5vw] 
                          bg-zinc-700 rounded-full">
            <div 
              style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
              className="absolute top-1/2 left-1/2 w-full flex items-center justify-start pl-2"
            >
              <div className="w-6 h-6 md:w-7 md:h-7 bg-zinc-100 rounded-full shadow-lg"></div>
            </div>
          </div>
        </div>


          {/* Second Eye */}
          <div className="flex items-center justify-center w-32 h-32 md:w-[15vw] md:h-[15vw] 
                bg-white/30 backdrop-blur-md rounded-full shadow-2xl">
  <div className="relative w-20 h-20 md:w-[9.5vw] md:h-[9.5vw] 
                  bg-zinc-700 rounded-full">
    <div 
      style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
      className="absolute top-1/2 left-1/2 w-full flex items-center justify-start pl-2"
    >
      <div className="w-6 h-6 md:w-7 md:h-7 bg-zinc-100 rounded-full shadow-lg"></div>
    </div>
  </div>
</div>

        </div>
      {/* Eyes End */}

      {/* Button */}
      <button
        onClick={openAuthModal}
        className="mt-8 sm:mt-12 md:mt-20 z-30 w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-black uppercase rounded-full font-['Neue_Montreal'] tracking-wider flex items-center justify-center gap-4 hover:scale-110 active:scale-95 transition-all duration-300 shadow-2xl"
      >
        Start Now
        <div className="w-3 h-3 bg-[#3D2352] rounded-full" />
      </button>
    </div>
  );
}

export default Ready;
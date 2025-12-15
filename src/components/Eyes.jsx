import React, { useEffect, useState } from 'react';

function Eyes() {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      var angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden">
      <div 
        data-scroll 
        data-scroll-speed="-0.7" 
        className="relative w-full h-full bg-[url('/play.png')] bg-cover bg-center"
      >
        <div className="flex gap-6 md:gap-10 absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]">
          {/* First Eye */}
          <div className="flex items-center justify-center w-32 h-32 md:w-[15vw] md:h-[15vw] bg-zinc-100 rounded-full shadow-2xl">
            <div className="relative w-20 h-20 md:w-[9.5vw] md:h-[9.5vw] bg-zinc-900 rounded-full">
              <div 
                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                className="absolute top-1/2 left-1/2 w-full flex items-center justify-start pl-2"
              >
                <div className="w-6 h-6 md:w-7 md:h-7 bg-zinc-100 rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>

          {/* Second Eye */}
          <div className="flex items-center justify-center w-32 h-32 md:w-[15vw] md:h-[15vw] bg-zinc-100 rounded-full shadow-2xl">
            <div className="relative w-20 h-20 md:w-[9.5vw] md:h-[9.5vw] bg-zinc-900 rounded-full">
              <div 
                style={{ transform: `translate(-50%, -50%) rotate(${rotate}deg)` }} 
                className="absolute top-1/2 left-1/2 w-full flex items-center justify-start pl-2"
              >
                <div className="w-6 h-6 md:w-7 md:h-7 bg-zinc-100 rounded-full shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
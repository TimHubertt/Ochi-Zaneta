import React from 'react';

function About({ openAuthModal }) {
  return (
    <div data-scroll data-scroll-speed="-0.08" className="w-full rounded-tl-3xl rounded-tr-3xl py-12 md:py-20 min-h-screen bg-[#BCA7E8] px-6 md:px-12">
      <h1 className="max-w-5xl mx-5 w-full font-['Neue_Montreal'] pb-6 text-[6vw] md:text-[3.5vw] text-left text-black leading-[7vw] md:leading-[4.2vw] tracking-tight my-8 mx-0">
        Zaneta delivers seamless, high-quality cleaning services for busy homes and businesses. Efficient. Reliable. Spotless.
        All you gotta do is doLittle, and we handle the rest.
      </h1>
      
      <div className="border-b-[1px]  border-t-[1px] text-black py-8 md:py-10 border-zinc-400 flex flex-col md:flex-row gap-6 md:gap-0">
        <h2 className="w-full md:w-1/3 font-['Neue_Montreal'] text-lg md:text-[1.2vw] font-semibold leading-relaxed tracking-tight mx-6 md:mx-12">
          What you can expect:
        </h2>
        
        <p className="w-full md:w-1/3 font-['Neue_Montreal'] text-base md:text-[1.1vw] leading-relaxed tracking-tight mx-6 md:mx-12">
          Professional and friendly cleaners. Flexible scheduling options. Eco-friendly cleaning products. 100% satisfaction guarantee.
        </p>
        
        <div className="w-full md:w-1/3 font-['Neue_Montreal'] text-base md:text-[1.1vw] text-black leading-relaxed tracking-tight mx-6 md:mx-12">
          <ul className="space-y-2">
            <li className="font-bold text-lg mb-3">Social:</li>
            <li>
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#E4405F] transition-colors duration-300">
                Instagram
              </a>
            </li>
           
            <li>
              <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#1877F2] transition-colors duration-300">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/zaneta/" target="_blank" rel="noopener noreferrer" className="hover:text-[#0A66C2] transition-colors duration-300">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#1DA1F2] transition-colors duration-300">
                Twitter
              </a>
            </li>
            
            <li className="font-bold text-lg mt-6 mb-2">Contact:</li>
            <li>
              <a href="mailto:info@zaneta.in" className="hover:text-[#8A2BE2] transition-colors duration-300">
                info@zaneta.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="w-full flex flex-col md:flex-row gap-6 md:gap-8 mt-10 md:mt-12">
        <div className="w-full md:w-1/2 mx-0 md:mx-12 font-['Neue_Montreal'] text-black px-0 md:px-0">
          <h1 className="text-5xl md:text-[3.5vw] font-semibold leading-tight tracking-tight mb-6">
            Our approach:
          </h1>
          <button
            onClick={openAuthModal}
            className="flex items-center gap-4 rounded-full bg-[#000] text-base md:text-[1.1vw] text-white px-8 py-4 hover:bg-[#3D2352] hover:scale-105 transition-all duration-300 cursor-pointer"
          >
            READ MORE
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </button>
        </div>
        <div className="w-full md:w-1/2 h-48 sm:h-64 md:h-[70vh] bg-[#3D2352] rounded-2xl mx-0 md:mx-12 mt-6 md:mt-0"></div>
      </div>
    </div>
  );
}

export default About;
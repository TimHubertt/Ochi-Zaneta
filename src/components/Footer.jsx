import React from 'react';

function Footer() {
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full min-h-[60vh] md:h-auto bg-zinc-900 p-8 md:p-16 text-white">
      
      {/* Left Section */}
      <div className="w-full md:w-1/2 flex flex-col justify-between">
        <h1 className="font-['Founders_Grotesk'] font-semibold tracking-wide leading-none text-6xl md:text-8xl lg:text-9xl uppercase mb-6">
          Eye-<br />Opening
        </h1>
        <p className="font-['Neue_Montreal'] text-base md:text-lg leading-relaxed text-gray-300 max-w-xl">
          We are committed to delivering exceptional cleaning services that transform your space and elevate your lifestyle. 
          Our dedicated team of professionals uses eco-friendly products and advanced techniques to ensure a spotless and 
          healthy environment for you and your loved ones.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2">
        <h1 className="font-['Founders_Grotesk'] font-semibold tracking-wide leading-none text-6xl md:text-8xl lg:text-9xl uppercase mb-8">
          Experiences
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-400 text-sm font-semibold mb-4">SOCIAL</p>
            <ul className="space-y-3 text-base font-['Neue_Montreal']">
              <li>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E4405F] transition-colors duration-300"
                >
                  Instagram
                </a>
              </li>
              
              <li>
                <a
                  href="https://facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1877F2] transition-colors duration-300"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/zaneta/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0A66C2] transition-colors duration-300"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1DA1F2] transition-colors duration-300"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-gray-400 text-sm font-semibold mb-4">CONTACT</p>
            <ul className="space-y-3 text-base font-['Neue_Montreal']">
              <li>
                <a
                  href="mailto:info@zaneta.in"
                  className="hover:text-[#BCA7E8] transition-colors duration-300"
                >
                  info@zaneta.in
                </a>
              </li>
              <li className="text-gray-400">
                Hyderabad, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-800">
          <p className="text-gray-500 text-sm">
            © 2025 Zaneta. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
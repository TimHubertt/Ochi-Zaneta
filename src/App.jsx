import React, { useState } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './components/LandingPage'
import Marquee from './components/Marquee';
import About from './components/About'
import Eyes from './components/Eyes'
import Featured from './components/Featured';
import Cards from './components/Cards';
import Ready from './components/Ready';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import LocomotiveScroll from 'locomotive-scroll';

function App() {
  const locomotiveScroll = new LocomotiveScroll();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <div className="w-full min-h-screen bg-zinc-900 text-white">
      <Navbar />
      <div id="home">
        <LandingPage openAuthModal={openAuthModal} />
      </div>
      <Marquee />
      <div id="about">
        <About openAuthModal={openAuthModal} />
      </div>
      <div id="eyes">
        <Eyes />
      </div>
      <div id="featured">
        <Featured />
      </div>
      <div id="services">
        <Cards openAuthModal={openAuthModal} />
      </div>
      <Ready openAuthModal={openAuthModal} />
      <div id="footer">
        <Footer />
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} />
    </div>
  )
}

export default App;

import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex space-x-8 text-[10px] font-medium tracking-[0.3em] uppercase hidden md:flex">
          <a href="#about" className="hover:text-amber-700 transition-colors gold-underline">About</a>
          <a href="#products" className="hover:text-amber-700 transition-colors gold-underline">Collection</a>
        </div>
        
        <div className="text-3xl tracking-[0.2em] serif font-light italic text-amber-900">
          <a href="#" className="hover:opacity-70 transition-opacity">Éclat d'Or</a>
        </div>

        <div className="flex space-x-8 text-[10px] font-medium tracking-[0.3em] uppercase hidden md:flex">
          <a href="#concierge" className="hover:text-amber-700 transition-colors gold-underline">AI Concierge</a>
          <a href="#contact" className="hover:text-amber-700 transition-colors gold-underline">Contact</a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
            <button className="text-black focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 8h16M4 16h16" />
                </svg>
            </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

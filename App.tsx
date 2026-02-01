
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Concierge from './components/Concierge';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // GSAP global config
    // @ts-ignore
    gsap.registerPlugin(ScrollTrigger);
    
    // Initialize Lenis Smooth Scroll
    // @ts-ignore
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', () => {
      // @ts-ignore
      ScrollTrigger.update();
    });

    // Hook Lenis into GSAP Ticker
    // @ts-ignore
    gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000);
    });

    // Reset lag smoothing for better performance
    // @ts-ignore
    gsap.ticker.lagSmoothing(0);
    
    // Simulate loading assets
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      clearTimeout(timer);
      lenis.destroy();
      // @ts-ignore
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  if (loading) return <Loader />;

  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Concierge />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;

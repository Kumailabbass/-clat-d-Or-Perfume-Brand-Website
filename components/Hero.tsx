
import React, { useEffect, useRef } from 'react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    gsap.fromTo(titleRef.current, 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.5 }
    );

    // @ts-ignore
    gsap.to(imageRef.current, {
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      },
      y: 100,
      scale: 1.1
    });
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden luxury-gradient">
      <div ref={imageRef} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=2000" 
          alt="Perfume Bottle" 
          className="w-full h-full object-cover opacity-30 grayscale"
        />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <span className="block text-[10px] tracking-[0.8em] uppercase font-medium mb-8 opacity-60">Paris &bull; Grasse &bull; London</span>
        <h1 ref={titleRef} className="serif text-6xl md:text-9xl font-light italic tracking-tight leading-none text-amber-900">
          Capture the <br /> <span className="ml-12 md:ml-24">Invisible.</span>
        </h1>
        <div className="mt-12">
          <a href="#products" className="inline-block px-10 py-4 border border-amber-900/20 hover:bg-amber-900 hover:text-white transition-all duration-500 text-[10px] tracking-[0.3em] uppercase font-medium">
            Discover the Collection
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30">
        <div className="w-[1px] h-20 bg-amber-900 animate-pulse"></div>
        <span className="text-[8px] tracking-[0.4em] uppercase mt-4">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;

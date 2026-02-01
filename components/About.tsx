
import React, { useEffect, useRef } from 'react';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // @ts-ignore
    gsap.fromTo(textRef.current, 
      { opacity: 0, x: -50 }, 
      { 
        opacity: 1, x: 0, duration: 1.2, 
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );
    // @ts-ignore
    gsap.fromTo(imgRef.current, 
      { opacity: 0, x: 50 }, 
      { 
        opacity: 1, x: 0, duration: 1.2, 
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      }
    );
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-48 px-6 bg-[#fcfbf7]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div ref={textRef}>
          <h2 className="serif text-4xl md:text-6xl font-light mb-8 text-amber-900">A Heritage of Senses.</h2>
          <p className="text-sm md:text-base text-stone-600 leading-relaxed mb-6 font-light">
            Founded in the heart of the French Riviera, Éclat d'Or creates olfactory masterpieces that transcend time. We believe a fragrance is not just a scent, but a silent storyteller that whispers of forgotten memories and future dreams.
          </p>
          <p className="text-sm md:text-base text-stone-600 leading-relaxed font-light">
            Every bottle is hand-poured, utilizing the rarest botanicals ethically sourced from around the globe. Our master perfumers blend traditional methods with avant-garde chemistry to achieve the perfect equilibrium of depth and lightness.
          </p>
          <div className="mt-10 flex items-center space-x-4">
             <div className="w-12 h-[1px] bg-amber-900"></div>
             <span className="serif italic text-xl">The House of Éclat d'Or</span>
          </div>
        </div>
        <div className="relative group overflow-hidden">
          <img 
            ref={imgRef}
            src="https://images.unsplash.com/photo-1594122230689-45899d9e6f69?auto=format&fit=crop&q=80&w=1200" 
            alt="Perfume workshop" 
            className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-105 grayscale hover:grayscale-0"
          />
          <div className="absolute inset-0 border border-amber-900/10 pointer-events-none m-4"></div>
        </div>
      </div>
    </section>
  );
};

export default About;

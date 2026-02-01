
import React, { useEffect, useRef } from 'react';

const Loader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const tl = gsap.timeline();
    
    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
    .to(lineRef.current, {
      width: "100%",
      duration: 1.5,
      ease: "power2.inOut"
    }, "-=0.5")
    .to(containerRef.current, {
      y: "-100%",
      duration: 1,
      ease: "power4.inOut",
      delay: 0.2
    });
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] bg-[#1a1a1a] flex flex-col items-center justify-center text-white">
      <div ref={textRef} className="opacity-0 translate-y-4 mb-4">
        <h1 className="serif text-4xl tracking-[0.3em] font-light italic">Éclat d'Or</h1>
        <p className="text-[10px] tracking-[0.5em] text-center mt-2 font-light opacity-60 uppercase">The Essence of Timelessness</p>
      </div>
      <div className="w-48 h-[1px] bg-white/10 overflow-hidden">
        <div ref={lineRef} className="w-0 h-full bg-amber-500"></div>
      </div>
    </div>
  );
};

export default Loader;

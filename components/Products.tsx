
import React, { useEffect, useRef } from 'react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // @ts-ignore
    const cards = containerRef.current?.querySelectorAll('.product-card');
    if (cards) {
        // @ts-ignore
        gsap.fromTo(cards, 
          { opacity: 0, y: 30 }, 
          { 
            opacity: 1, y: 0, duration: 0.8, stagger: 0.2,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%"
            }
          }
        );
    }
  }, []);

  return (
    <section id="products" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-[10px] tracking-[0.5em] uppercase font-semibold opacity-40 mb-4 block">The Selection</span>
          <h2 className="serif text-4xl md:text-6xl text-amber-900 italic font-light">Iconic Creations</h2>
        </div>

        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="product-card group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-stone-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                   <button className="bg-white text-black px-6 py-3 text-[10px] tracking-[0.2em] uppercase hover:bg-amber-900 hover:text-white transition-colors">Quick View</button>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] tracking-widest text-stone-400 uppercase mb-2">{product.category}</p>
                <h3 className="serif text-xl mb-1 text-amber-900">{product.name}</h3>
                <p className="text-sm font-medium text-stone-800">{product.price}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {product.notes.map((note, idx) => (
                        <span key={idx} className="text-[8px] bg-stone-100 px-2 py-1 text-stone-500 uppercase tracking-tighter">{note}</span>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;


import React, { useState, useRef, useEffect } from 'react';
import { getScentRecommendation } from '../services/geminiService';
import { ScentRecommendation } from '../types';

const Concierge: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState<ScentRecommendation | null>(null);
  const [loading, setLoading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const result = await getScentRecommendation(input);
      setRecommendation(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (recommendation && resultRef.current) {
        // @ts-ignore
        gsap.fromTo(resultRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });
    }
  }, [recommendation]);

  return (
    <section id="concierge" className="py-24 px-6 bg-[#fcfbf7]">
      <div className="max-w-4xl mx-auto border border-amber-900/10 p-12 bg-white shadow-2xl shadow-amber-900/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        <div className="text-center mb-12 relative z-10">
          <span className="text-[10px] tracking-[0.5em] uppercase text-amber-700 block mb-4">The Olfactory Alchemist</span>
          <h2 className="serif text-4xl md:text-5xl text-amber-900 italic font-light mb-6">Discovery Through Soul</h2>
          <p className="text-sm text-stone-500 font-light max-w-xl mx-auto">
            Describe a memory, a dream, or a mood. Our AI Concierge will distill your thoughts into a bespoke fragrance composition.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., A rainy morning in a library full of old books..."
              className="flex-1 bg-stone-50 border border-stone-200 px-6 py-4 text-sm focus:outline-none focus:border-amber-700 transition-colors italic"
            />
            <button 
              disabled={loading}
              className="bg-amber-900 text-white px-8 py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-black transition-colors disabled:bg-stone-400"
            >
              {loading ? 'Distilling...' : 'Create My Scent'}
            </button>
          </div>
        </form>

        {recommendation && (
          <div ref={resultRef} className="pt-12 border-t border-amber-900/10 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="serif text-3xl text-amber-900 italic mb-2">{recommendation.fragranceName}</h3>
              <p className="text-[10px] tracking-widest uppercase text-amber-700 font-semibold mb-6">{recommendation.scentProfile}</p>
              <p className="text-stone-600 text-sm italic leading-relaxed mb-6">
                "{recommendation.poeticDescription}"
              </p>
            </div>
            <div className="bg-stone-50 p-8 border border-stone-100">
               <div className="space-y-6">
                 <div>
                   <p className="text-[8px] tracking-[0.3em] uppercase text-stone-400 mb-2 font-bold">Top Notes</p>
                   <p className="serif text-lg">{recommendation.notes.top}</p>
                 </div>
                 <div>
                   <p className="text-[8px] tracking-[0.3em] uppercase text-stone-400 mb-2 font-bold">Heart Notes</p>
                   <p className="serif text-lg">{recommendation.notes.heart}</p>
                 </div>
                 <div>
                   <p className="text-[8px] tracking-[0.3em] uppercase text-stone-400 mb-2 font-bold">Base Notes</p>
                   <p className="serif text-lg">{recommendation.notes.base}</p>
                 </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Concierge;

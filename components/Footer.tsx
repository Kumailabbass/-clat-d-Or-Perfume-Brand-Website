
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h3 className="serif text-3xl italic tracking-widest mb-6">Éclat d'Or</h3>
            <p className="text-xs text-stone-400 leading-relaxed max-w-xs">
              Meticulously crafted fragrances that evoke emotions and capture the essence of fleeting moments.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-6 text-stone-500">Navigation</h4>
            <ul className="space-y-4 text-xs">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">Our Story</a></li>
              <li><a href="#products" className="hover:text-amber-400 transition-colors">Collection</a></li>
              <li><a href="#concierge" className="hover:text-amber-400 transition-colors">AI Discovery</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Visit Atelier</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-6 text-stone-500">Legal</h4>
            <ul className="space-y-4 text-xs">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold mb-6 text-stone-500">Join the Circle</h4>
            <p className="text-[10px] text-stone-400 mb-6 uppercase tracking-widest">Receive curated olfactory updates</p>
            <div className="flex border-b border-stone-700 pb-2">
              <input type="email" placeholder="Email Address" className="bg-transparent text-xs focus:outline-none w-full italic" />
              <button className="text-[10px] tracking-[0.2em] uppercase text-amber-500">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-[8px] tracking-[0.3em] uppercase text-stone-500">
          <p>&copy; 2026 Éclat d'Or Artisan Fragrances. All rights reserved.</p>
          <div className="flex space-x-6 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

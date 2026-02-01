
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="md:w-1/3">
          <h2 className="serif text-5xl text-amber-900 italic mb-8">Visit the Atelier.</h2>
          <div className="space-y-6 text-sm text-stone-600 font-light">
            <div>
              <p className="font-semibold uppercase tracking-widest text-[10px] text-stone-400 mb-2">Location</p>
              <p> Paris, France</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-widest text-[10px] text-stone-400 mb-2">Concierge</p>
              <p>+33 1 00 00 00 00 <br /> concierge@eclatdor-concept.com</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-widest text-[10px] text-stone-400 mb-2">Hours</p>
              <p>Mon - Sat: 10:00 - 19:00 <br /> Sun: By Appointment Only</p>
            </div>
          </div>
        </div>

        <div className="md:w-2/3">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border-b border-stone-200 py-2">
                <input type="text" placeholder="Your Name" className="w-full bg-transparent focus:outline-none text-sm italic placeholder:text-stone-300" />
              </div>
              <div className="border-b border-stone-200 py-2">
                <input type="email" placeholder="Your Email" className="w-full bg-transparent focus:outline-none text-sm italic placeholder:text-stone-300" />
              </div>
            </div>
            <div className="border-b border-stone-200 py-2">
              <textarea placeholder="Tell us about your olfactory preference..." rows={4} className="w-full bg-transparent focus:outline-none text-sm italic placeholder:text-stone-300"></textarea>
            </div>
            <button className="px-12 py-4 bg-amber-900 text-white text-[10px] tracking-[0.4em] uppercase hover:bg-black transition-all">Send Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

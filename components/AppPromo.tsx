'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function AppPromo() {
  return (
    <section className="py-24 bg-brand-navy-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-16 relative">
        <div className="flex-1 order-2 md:order-1 relative h-[600px] w-full flex items-center justify-center">
            {/* Phone mockup placeholder */}
            <div className="relative w-72 h-[550px] bg-brand-navy border-8 border-brand-card rounded-[3rem] shadow-2xl overflow-hidden z-20">
               <div className="absolute top-0 inset-x-0 h-6 bg-brand-card rounded-b-3xl" />
               <Image src="https://picsum.photos/seed/appmockup/500/1000" alt="App Mockup" fill className="object-cover opacity-80" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-brand-navy/30" />
               <div className="absolute bottom-8 left-6 right-6 p-4 bg-brand-card/90 backdrop-blur-md rounded-2xl border border-brand-border">
                  <p className="text-white font-bold text-sm mb-1">Rezervisano uspješno!</p>
                  <p className="text-white/50 text-xs">Stol za 2, Sushi San</p>
               </div>
            </div>
            {/* Backdrop elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/20 rounded-full blur-[80px] z-10" />
        </div>
        
        <div className="flex-1 order-1 md:order-2">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Ponesite Locato svuda sa sobom</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Preuzmite našu besplatnu aplikaciju za iOS i Android. Otkrivajte restorane u hodu, dobijte popuste i čuvajte svoja omiljena mjesta u džepu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
             <button className="bg-brand-card hover:bg-brand-border border border-brand-border rounded-2xl px-6 py-4 flex items-center gap-4 transition-colors">
                 <span className="text-3xl">🍎</span>
                 <div className="text-left">
                     <p className="text-xs text-white/50">Download on the</p>
                     <p className="text-lg font-bold text-white leading-tight">App Store</p>
                 </div>
             </button>
             <button className="bg-brand-card hover:bg-brand-border border border-brand-border rounded-2xl px-6 py-4 flex items-center gap-4 transition-colors">
                 <span className="text-3xl">🤖</span>
                 <div className="text-left">
                     <p className="text-xs text-white/50">GET IT ON</p>
                     <p className="text-lg font-bold text-white leading-tight">Google Play</p>
                 </div>
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}

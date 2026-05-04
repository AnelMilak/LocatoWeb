'use client';

import { motion } from 'motion/react';
import Link from 'next/link';

export default function PartnerCta() {
  return (
    <section className="py-24 bg-brand-card relative overflow-hidden border-y border-brand-border">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/restaurant-kitchen/1920/600')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-card via-brand-card/90 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Vodite restoran?</h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Udružite se s nama i dosegnite hiljade novih gostiju svaki dan. 
            Ostvarite pristup analitici, upravljajte rezervacijama u realnom vremenu i podignite svoj posao na viši nivo uz pomoć naših naprednih alata.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#" className="bg-white text-brand-navy font-bold px-8 py-4 rounded-full text-center hover:bg-brand-orange hover:text-white transition-colors duration-300 shadow-xl">
              Postanite Partner
            </Link>
            <Link href="#" className="bg-brand-navy border border-brand-border text-white font-bold px-8 py-4 rounded-full text-center hover:border-brand-orange hover:text-brand-orange transition-colors duration-300">
              Saznajte Više
            </Link>
          </div>
        </div>
        
        <div className="hidden lg:block relative w-full max-w-md h-[400px]">
          {/* Decorative dashboard mock elements */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="absolute top-10 right-10 w-64 h-32 bg-brand-navy border border-brand-border rounded-2xl shadow-2xl p-4 z-20 backdrop-blur-sm"
          >
            <p className="text-xs text-white/50 mb-2">Danasnji Prihod</p>
            <p className="text-2xl font-bold text-white mb-2">1,245.00 KM <span className="text-green-500 text-sm font-normal">+12%</span></p>
            <div className="w-full h-8 bg-brand-card rounded-lg overflow-hidden flex items-end">
              <div className="w-1/6 h-full bg-brand-orange/20 mr-1" />
              <div className="w-1/6 h-[80%] bg-brand-orange/40 mr-1" />
              <div className="w-1/6 h-[60%] bg-brand-orange/60 mr-1" />
              <div className="w-1/6 h-full bg-brand-gold/40 mr-1" />
              <div className="w-1/6 h-[40%] bg-brand-orange mr-1" />
              <div className="w-1/6 h-[90%] bg-brand-gold" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="absolute bottom-10 left-0 w-72 h-40 bg-brand-navy border border-brand-border rounded-2xl shadow-2xl p-4 z-10 backdrop-blur-sm flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange font-bold">A</div>
              <div>
                <p className="text-sm font-bold text-white">Nova Rezervacija</p>
                <p className="text-xs text-white/50">Amir H. • 4 osobe</p>
              </div>
            </div>
            <div className="bg-brand-card p-3 rounded-lg text-xs text-white font-mono flex justify-between">
               <span>Danas, 20:00</span>
               <span className="text-brand-orange inline-flex gap-1 items-center">
                 <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                 Potvrđeno
               </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

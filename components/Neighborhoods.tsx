'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const NEIGHBORHOODS = [
  { name: 'Baščaršija', count: 124, image: 'https://picsum.photos/seed/bascarsija/600/800' },
  { name: 'Centar', count: 86, image: 'https://picsum.photos/seed/centar/600/800' },
  { name: 'Grbavica', count: 42, image: 'https://picsum.photos/seed/grbavica/600/800' },
  { name: 'Ilidža', count: 56, image: 'https://picsum.photos/seed/ilidza/600/800' },
];

export default function Neighborhoods() {
  return (
    <section className="py-24 bg-brand-navy relative">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-gold font-bold uppercase tracking-wider text-sm mb-3">Popularne Lokacije</h2>
            <h3 className="text-3xl md:text-5xl font-extrabold text-white">Istražite gradske kvartove</h3>
          </div>
          <Link href="#" className="flex items-center gap-2 text-brand-orange font-bold hover:gap-4 transition-all">
            Pregledaj mapu <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEIGHBORHOODS.map((neighborhood, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative group rounded-[32px] overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <Image 
                src={neighborhood.image} 
                alt={neighborhood.name} 
                fill 
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-brand-gold transition-colors">{neighborhood.name}</h4>
                <p className="text-white/70 font-medium">{neighborhood.count} restorana</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

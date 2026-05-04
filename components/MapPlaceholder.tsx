'use client';

import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { Restaurant } from '@/lib/data';

interface Props {
  restaurants: Restaurant[];
}

export default function MapPlaceholder({ restaurants }: Props) {
  return (
    <div className="relative w-full h-full bg-[#1A1D24] overflow-hidden">
      {/* Background line pattern to simulate streets */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          transform: 'rotate(-15deg) scale(1.5)'
        }}
      />
      
      {/* Text map overlay labels like "Sarajevo kuhinja" to match image */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-[20%] left-[30%] text-white/50 text-xs font-semibold">Stari Grad</div>
         <div className="absolute top-[50%] left-[20%] text-white/50 text-xs font-semibold">Centar</div>
         <div className="absolute top-[70%] left-[40%] text-white/50 text-xs font-semibold">Grbavica</div>
         <div className="absolute top-[30%] right-[20%] text-white/50 text-xs font-semibold">Vratnik</div>
      </div>

      {/* Markers */}
      {restaurants.map((r, i) => {
        // Group markers tightly towards center like the image
        const top = 30 + ((i * 17) % 40) + '%';
        const left = 30 + ((i * 23) % 40) + '%';
        
        return (
          <motion.div
            key={r.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.15 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ top, left }}
          >
            <div className="relative">
              <div className="absolute -inset-2 bg-brand-orange/30 rounded-full animate-ping opacity-0 group-hover:opacity-100" />
              <div className="w-8 h-8 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-lg relative">
                <div className="w-2.5 h-2.5 bg-white rounded-full" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-brand-orange" />
              </div>
              
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20 whitespace-nowrap">
                <div className="bg-brand-card border border-brand-border rounded-lg px-2.5 py-1.5 shadow-xl">
                  <p className="text-xs font-bold text-white">{r.name}</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

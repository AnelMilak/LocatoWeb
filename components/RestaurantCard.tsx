'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Star, Heart, MapPin, Banknote } from 'lucide-react';
import { Restaurant } from '@/lib/data';

interface Props {
  restaurant: Restaurant;
  index: number;
}

export default function RestaurantCard({ restaurant, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group relative flex flex-col rounded-[24px] bg-brand-card border border-brand-border hover:border-brand-border/80 transition-colors duration-300 overflow-hidden shadow-lg h-full"
    >
      <Link href={`/restaurant/${restaurant.id}`} className="flex-1 flex flex-col">
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-[24px]">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Top badges row */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            {restaurant.trending && (
              <div className="bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-md">
                🔥 Popularno
              </div>
            )}
            <div className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide shadow-md ${
              restaurant.isOpen 
                ? 'bg-emerald-500/90 text-white' 
                : 'bg-red-500/90 text-white'
            }`}>
              {restaurant.isOpen ? 'Otvoreno' : 'Zatvoreno'}
            </div>
          </div>
          <button 
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors z-10"
            onClick={(e) => {
              e.preventDefault();
              // Prevent navigation when clicking the heart
            }}
          >
            <Heart size={16} />
          </button>
        </div>
        
        <div className="flex flex-col gap-1 p-4 flex-1">
          {/* Category pill */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-brand-orange uppercase tracking-wider">
              {restaurant.category}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-white/40 font-bold">
               <Banknote size={12} />
               {restaurant.priceRange}
            </div>
          </div>

          <h3 className="text-lg font-bold tracking-tight text-white group-hover:text-brand-orange transition-colors duration-300">
            {restaurant.name}
          </h3>
          <p className="text-sm text-white/50 line-clamp-2 mt-1">
            {restaurant.description}
          </p>

          {/* Bottom info row */}
          <div className="flex items-center justify-between mt-auto pt-4">
            <div className="flex items-center gap-1.5">
              <Star size={14} className="fill-brand-gold text-brand-gold" />
              <span className="text-sm font-semibold text-brand-gold">{restaurant.rating}</span>
              <span className="text-xs text-white/40">({restaurant.reviewsCount})</span>
            </div>
            {restaurant.distance && (
              <div className="flex items-center gap-1 text-white/40">
                <MapPin size={12} />
                <span className="text-xs">{restaurant.distance}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

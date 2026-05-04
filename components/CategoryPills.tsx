'use client';

import { motion } from 'motion/react';
import { CATEGORIES } from '@/lib/data';
import * as LucideIcons from 'lucide-react';

interface Props {
  selectedCategory: string | null;
  onSelectCategory: (id: string | null) => void;
}

export default function CategoryPills({ selectedCategory, onSelectCategory }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-white relative z-20">Smart Categories</h2>
      <div className="flex gap-4 overflow-x-auto pb-4 pt-2 hide-scrollbar snap-x relative z-20">
        {CATEGORIES.map((category) => {
          // Dynamically get the icon component from lucide-react
          const IconComponent = (LucideIcons as any)[category.icon];
          const isSelected = selectedCategory === category.id;

          return (
            <motion.button
              key={category.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectCategory(isSelected ? null : category.id)}
              className={`snap-start shrink-0 flex flex-col items-center justify-center gap-3 w-28 h-28 rounded-2xl transition-all duration-300 border ${
                isSelected
                  ? 'bg-brand-card border-brand-gold text-brand-gold shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                  : 'bg-brand-card border-brand-border text-white hover:border-white/30'
              }`}
            >
              {IconComponent && (
                <IconComponent 
                  size={32} 
                  strokeWidth={1.5} 
                  className={isSelected ? 'text-brand-gold' : 'text-white'} 
                />
              )}
              <span className="text-xs font-medium text-center w-full px-2 leading-tight">
                {category.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

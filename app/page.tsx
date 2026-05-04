'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSearch from '@/components/HeroSearch';
import CategoryPills from '@/components/CategoryPills';
import RestaurantCard from '@/components/RestaurantCard';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import AppPromo from '@/components/AppPromo';
import Neighborhoods from '@/components/Neighborhoods';
import PartnerCta from '@/components/PartnerCta';
import Footer from '@/components/Footer';
import { getRestaurantsFromDB, CATEGORIES, Restaurant } from '@/lib/data';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<{ explanation: string; restaurantIds: string[] } | null>(null);
  const [allRestaurants, setAllRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getRestaurantsFromDB();
      setAllRestaurants(data);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  // Filter logic
  let displayedRestaurants = allRestaurants;
  
  if (aiResult) {
    displayedRestaurants = allRestaurants.filter(r => aiResult.restaurantIds.includes(r.id));
  } else if (selectedCategory) {
    const selectedCatName = CATEGORIES.find(c => c.id === selectedCategory)?.name;
    displayedRestaurants = allRestaurants.filter(r => r.category === selectedCatName);
  }

  return (
    <main className="min-h-screen bg-brand-navy relative font-sans overflow-x-hidden">
      {/* Background Image Wrapper for Top Area */}
      <div className="absolute top-0 w-full h-[70vh] z-0">
         <Image
           src="https://picsum.photos/seed/cevapi/1920/1080"
           alt="Cevapi Background"
           fill
           className="object-cover opacity-20 mix-blend-overlay"
           referrerPolicy="no-referrer"
         />
         <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/30 via-brand-navy/80 to-brand-navy" />
      </div>

      <div className="relative z-10 w-full">
        {/* Navigation Bar */}
        <Navbar />

        {/* Hero Area */}
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center">
          <HeroSearch onResults={setAiResult} />
        </div>

        {/* Filters Area */}
        <div className="max-w-7xl mx-auto px-6 py-4">
          <CategoryPills 
            selectedCategory={selectedCategory} 
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setAiResult(null); 
            }} 
          />
        </div>

        {/* Restuarant Grid Area */}
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 w-full">
          <AnimatePresence mode="popLayout">
            {aiResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mb-12 p-8 rounded-[32px] bg-brand-card shadow-2xl border border-brand-orange/30 relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-orange blur-3xl opacity-20 rounded-full" />
                <div className="flex flex-col md:flex-row items-start gap-6 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-brand-orange/20 text-brand-orange flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(255,107,0,0.3)] border border-brand-orange/30">
                    <span className="text-2xl">✨</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Gemini AI sažetak</h3>
                    <p className="text-white/80 leading-relaxed text-lg">
                      {aiResult.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-sm font-bold text-brand-gold uppercase tracking-widest mb-2">
                Istražite
              </h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                {aiResult ? 'AI Preporuke (' + displayedRestaurants.length + ')' : (selectedCategory ? 'Odabrani Restorani' : 'Najpopularnije Danas')}
              </h3>
            </div>
            
            {!aiResult && (
              <div className="hidden sm:flex gap-3">
                <button className="w-12 h-12 rounded-full bg-brand-card flex items-center justify-center text-white border border-brand-border hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-lg">
                  <ChevronLeft size={20} />
                </button>
                <button className="w-12 h-12 rounded-full bg-brand-card flex items-center justify-center text-white border border-brand-border hover:bg-brand-orange hover:text-white hover:border-brand-orange transition-all shadow-lg">
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {displayedRestaurants.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-20 text-center text-brand-orange bg-brand-card rounded-[32px] border border-brand-border shadow-xl flex flex-col items-center justify-center"
                >
                  <span className="text-4xl mb-4">🍽️</span>
                  <p className="text-xl text-white/50 font-medium">Nema rezultata za odabrani filter.</p>
                </motion.div>
              ) : (
                displayedRestaurants.map((restaurant, idx) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} index={idx} />
                ))
              )}
            </AnimatePresence>
          </motion.div>
          
          {/* Load More Button fallback */}
          {!aiResult && displayedRestaurants.length > 0 && (
            <div className="mt-12 flex justify-center">
              <button className="bg-transparent border-2 border-brand-orange text-brand-orange font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-full hover:bg-brand-orange hover:text-white transition-all shadow-lg shadow-brand-orange/10">
                Prikaži Još Restorana
              </button>
            </div>
          )}
        </div>

        {/* Features Section */}
        <Features />

        {/* Mobile App Promo */}
        <AppPromo />

        {/* Testimonials */}
        <Testimonials />

        {/* Neighborhoods Section */}
        <Neighborhoods />

        {/* Call to Action for Partners */}
        <PartnerCta />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}

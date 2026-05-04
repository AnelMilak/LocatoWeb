'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryPills from '@/components/CategoryPills';
import RestaurantCard from '@/components/RestaurantCard';
import { getRestaurantsFromDB, Restaurant } from '@/lib/data';
import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getRestaurantsFromDB();
      setRestaurants(data);
      setIsLoading(false);
    };
    fetchData();
  }, []);
  return (
    <main className="min-h-screen bg-brand-navy font-sans relative overflow-x-hidden">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10 w-full">
        {/* Header and Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Svi Restorani</h1>
            <p className="text-white/60 text-lg">Pretražite i filtrirajte najbolja mjesta u gradu.</p>
          </div>
          <div className="w-full md:w-96 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
               <Search size={20} className="text-white/40" />
            </div>
            <input 
              type="text" 
              placeholder="Pronađi po imenu ili lokaciji..." 
              className="w-full bg-brand-card border border-brand-border rounded-full py-3 pl-12 pr-4 text-white placeholder:text-white/40 outline-none focus:border-brand-orange transition-colors shadow-lg"
            />
          </div>
        </div>

        {/* Categories (just for UI placeholder) */}
        <div className="mb-12">
            <CategoryPills selectedCategory={null} onSelectCategory={() => {}} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {restaurants.map((restaurant, idx) => (
             <RestaurantCard key={restaurant.id} restaurant={restaurant} index={idx} />
          ))}
        </div>
        
        {/* Pagination placeholder */}
        <div className="mt-16 flex justify-center gap-2">
           <button className="w-10 h-10 rounded-xl bg-brand-orange text-white font-bold">1</button>
           <button className="w-10 h-10 rounded-xl bg-brand-card text-white/50 hover:bg-white/10 hover:text-white transition-colors">2</button>
           <button className="w-10 h-10 rounded-xl bg-brand-card text-white/50 hover:bg-white/10 hover:text-white transition-colors">3</button>
           <span className="w-10 h-10 flex items-center justify-center text-white/30">...</span>
           <button className="w-10 h-10 rounded-xl bg-brand-card text-white/50 hover:bg-white/10 hover:text-white transition-colors">8</button>
        </div>
      </div>

      <Footer />
    </main>
  );
}

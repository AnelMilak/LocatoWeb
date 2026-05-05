import { getRestaurantById } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Clock, Info, ChevronLeft, Heart, Share, CalendarCheck, Phone, Globe, ExternalLink, Navigation, Banknote } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default async function RestaurantPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const restaurant = await getRestaurantById(resolvedParams.id);

  if (!restaurant) {
    return (
      <main className="min-h-screen bg-brand-navy font-sans text-white flex items-center justify-center">
        <h1>Restoran nije pronađen</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-brand-navy font-sans">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Top actions */}
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
            <ChevronLeft size={20} />
            <span className="font-medium">Nazad na pretragu</span>
          </Link>
          
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-white border border-brand-border hover:bg-white/10 transition-colors">
              <Share size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-brand-card flex items-center justify-center text-white border border-brand-border hover:bg-white/10 transition-colors">
              <Heart size={18} />
            </button>
          </div>
        </div>

        {/* Hero Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 h-[400px]">
          <div className="md:col-span-2 relative rounded-[32px] overflow-hidden">
            <Image 
              src={restaurant.image} 
              alt={restaurant.name} 
              fill 
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            <div className="relative flex-1 rounded-[32px] overflow-hidden">
               <Image 
                 src={`https://picsum.photos/seed/${restaurant.id}food/400/300`} 
                 alt="Food" 
                 fill 
                 className="object-cover"
                 referrerPolicy="no-referrer"
               />
            </div>
            <div className="relative flex-1 rounded-[32px] overflow-hidden group cursor-pointer">
               <Image 
                 src={`https://picsum.photos/seed/${restaurant.id}interior/400/300`} 
                 alt="Interior" 
                 fill 
                 className="object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                 <span className="text-white font-bold">+ 12 Fotografija</span>
               </div>
            </div>
          </div>
        </div>

        {/* Content Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-2">
               <span className="px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-sm font-bold uppercase tracking-wider">
                 {restaurant.category}
               </span>
               <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                 restaurant.isOpen 
                   ? 'bg-emerald-500/20 text-emerald-400' 
                   : 'bg-red-500/20 text-red-400'
               }`}>
                 {restaurant.isOpen ? '● Otvoreno' : '● Zatvoreno'}
               </span>
               {restaurant.distance && (
                 <span className="px-3 py-1 rounded-full bg-brand-card border border-brand-border text-white/70 text-sm font-medium flex items-center gap-1.5">
                   <Navigation size={12} />
                   {restaurant.distance}
                 </span>
               )}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">{restaurant.name}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-white/70 mb-8 border-b border-brand-border pb-8">
              <div className="flex items-center gap-2">
                <Star className="text-brand-gold fill-brand-gold" size={20} />
                <span className="text-lg font-bold text-white">{restaurant.rating}</span>
                <span>({restaurant.reviewsCount} recenzija)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-brand-orange" />
                <span>{restaurant.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Banknote size={20} className="text-emerald-400" />
                <span>{restaurant.priceRange}</span>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">O restoranu</h3>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              {restaurant.description}
            </p>

            {/* Info section with real database fields */}
            <h3 className="text-2xl font-bold text-white mb-4">Informacije</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {restaurant.openingHours && (
                <div className="flex items-start gap-4 p-4 bg-brand-card border border-brand-border rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange/15 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-1">Radno vrijeme</p>
                    <p className="text-white font-medium">{restaurant.openingHours}</p>
                  </div>
                </div>
              )}

              {restaurant.contactNumber && (
                <a href={`tel:${restaurant.contactNumber}`} className="flex items-start gap-4 p-4 bg-brand-card border border-brand-border rounded-2xl hover:border-brand-orange/50 transition-colors group/info">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-1">Telefon</p>
                    <p className="text-white font-medium group-hover/info:text-brand-orange transition-colors">{restaurant.contactNumber}</p>
                  </div>
                </a>
              )}

              {restaurant.websiteUrl && (
                <a href={restaurant.websiteUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-brand-card border border-brand-border rounded-2xl hover:border-brand-orange/50 transition-colors group/info">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center shrink-0">
                    <Globe size={20} className="text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-1">Web stranica</p>
                    <p className="text-white font-medium group-hover/info:text-brand-orange transition-colors truncate">{restaurant.websiteUrl.replace(/^https?:\/\//, '')}</p>
                  </div>
                </a>
              )}

              {restaurant.googleMapsUri && (
                <a href={restaurant.googleMapsUri} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-4 bg-brand-card border border-brand-border rounded-2xl hover:border-brand-orange/50 transition-colors group/info">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
                    <ExternalLink size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wider font-semibold mb-1">Google Maps</p>
                    <p className="text-white font-medium group-hover/info:text-brand-orange transition-colors">Otvori na mapi →</p>
                  </div>
                </a>
              )}
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">Sadržaji</h3>
            <div className="flex flex-wrap gap-3 mb-8">
              {restaurant.tags.map(tag => (
                <span key={tag} className="px-4 py-2 bg-brand-card border border-brand-border rounded-xl text-white/80">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          {/* Reservation Widget */}
          <div className="lg:col-span-1">
            <div className="bg-brand-card border border-brand-border rounded-[32px] p-8 sticky top-32 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <CalendarCheck className="text-brand-orange" size={24} />
                Rezervišite stol
              </h3>

              <div className="space-y-4 mb-6">
                 <div className="bg-brand-navy p-4 rounded-2xl flex items-center gap-3 border border-brand-border cursor-pointer hover:border-brand-orange transition-colors">
                   <Clock className="text-white/50" size={20} />
                   <div>
                     <p className="text-xs text-white/50 mb-1">Datum i Vrijeme</p>
                     <p className="text-sm font-bold text-white">Danas, 19:30</p>
                   </div>
                 </div>
                 
                 <div className="bg-brand-navy p-4 rounded-2xl flex items-center gap-3 border border-brand-border cursor-pointer hover:border-brand-orange transition-colors">
                   <span className="text-white/50 text-xl">👥</span>
                   <div>
                     <p className="text-xs text-white/50 mb-1">Broj osoba</p>
                     <p className="text-sm font-bold text-white">2 osobe</p>
                   </div>
                 </div>
              </div>

              <button className="w-full bg-brand-orange text-white font-bold py-4 rounded-2xl hover:bg-brand-orange-dark transition-colors mb-4 shadow-lg shadow-brand-orange/20">
                Pronađi Sto
              </button>
              
              <p className="text-xs text-center text-white/40 flex items-center justify-center gap-1">
                <Info size={14} /> Ne naplaćuje se rezervacija
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

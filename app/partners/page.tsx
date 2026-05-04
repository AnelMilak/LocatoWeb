import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PartnerCta from '@/components/PartnerCta';
import Image from 'next/image';
import { Star, BarChart, Users, Zap } from 'lucide-react';

export default function PartnersPage() {
  return (
    <main className="min-h-screen bg-brand-navy font-sans relative overflow-x-hidden">
      <Navbar />
      
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Povećajte promet svog restorana</h1>
           <p className="text-white/70 text-lg md:text-xl mb-8 leading-relaxed">
             Pridružite se Locato mreži i ostvarite pristup hiljadama korisnika koji svakodnevno traže gdje će jesti. Upravljajte rezervacijama i pratite analitiku.
           </p>
           <button className="bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-4 rounded-full transition-colors font-bold shadow-xl shadow-brand-orange/20 text-lg">
             Registrujte svoj posao
           </button>
        </div>
        <div className="flex-1 relative h-[500px] w-full rounded-[2rem] overflow-hidden border border-brand-border shadow-2xl">
           <Image src="https://picsum.photos/seed/restaurantowner/800/800" alt="Restaurant Owner" fill className="object-cover" referrerPolicy="no-referrer" />
           <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
        </div>
      </div>

      {/* Benefits */}
      <div className="bg-brand-navy-light py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">Zašto postati partner?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-brand-card p-8 rounded-3xl border border-brand-border">
               <BarChart size={32} className="text-brand-orange mb-6" />
               <h3 className="text-xl font-bold text-white mb-3">Analitika</h3>
               <p className="text-white/60 text-sm leading-relaxed">Pratite preglede vašeg profila, broj rezervacija, popularne sate i ponašanje gostiju kroz napredni dashboard.</p>
            </div>
            <div className="bg-brand-card p-8 rounded-3xl border border-brand-border">
               <Users size={32} className="text-brand-orange mb-6" />
               <h3 className="text-xl font-bold text-white mb-3">Novi Gosti</h3>
               <p className="text-white/60 text-sm leading-relaxed">Pristupite bazi korisnika obogaćenoj AI pretragom koja ciljano spaja goste sa vašom ponudom.</p>
            </div>
            <div className="bg-brand-card p-8 rounded-3xl border border-brand-border">
               <Zap size={32} className="text-brand-orange mb-6" />
               <h3 className="text-xl font-bold text-white mb-3">Smart Table Mng</h3>
               <p className="text-white/60 text-sm leading-relaxed">Optimizirajte popunjenost restorana sa našim sistemom za pametne rezervacije bez preklapanja.</p>
            </div>
            <div className="bg-brand-card p-8 rounded-3xl border border-brand-border">
               <Star size={32} className="text-brand-orange mb-6" />
               <h3 className="text-xl font-bold text-white mb-3">Istaknuti Status</h3>
               <p className="text-white/60 text-sm leading-relaxed">Mogućnost promotivnog pozicioniranja na vrhu rezultata i unutar preporuka AI asistenta.</p>
            </div>
          </div>
        </div>
      </div>

      <PartnerCta />
      <Footer />
    </main>
  );
}

'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Emina B.',
    role: 'Food Blogger',
    image: 'https://picsum.photos/seed/emina/200/200',
    quote: 'Locato mi je potpuno promijenio način na koji pronalazim nova mjesta u gradu. AI preporuke su zastrašujuće precizne!',
    rating: 5
  },
  {
    name: 'Haris M.',
    role: 'Softverski Inženjer',
    image: 'https://picsum.photos/seed/haris/200/200',
    quote: 'Rezervacije u 2 klika bez pozivanja. Savršeno za poslovne sastanke kada mi hitno treba dobar restoran.',
    rating: 5
  },
  {
    name: 'Lejla S.',
    role: 'Studentica',
    image: 'https://picsum.photos/seed/lejla/200/200',
    quote: 'Najbolje od svega je što mi često predloži skrivene bistroe za koje nikad ne bih saznala šetajući centrom.',
    rating: 4
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-navy relative overflow-hidden">
      <div className="absolute left-[-10%] top-[20%] w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-3">Iskustva Korisnika</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Šta kažu oni koji nas vole?</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-brand-card border border-brand-border p-8 rounded-3xl relative"
            >
              <div className="flex gap-1 mb-6 text-brand-gold">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-brand-gold" />
                ))}
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-8 select-none">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden relative">
                   <Image src={t.image} alt={t.name} fill className="object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                   <h4 className="text-white font-bold">{t.name}</h4>
                   <p className="text-white/50 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

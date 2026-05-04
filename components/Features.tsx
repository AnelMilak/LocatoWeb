'use client';

import { motion } from 'motion/react';
import { BrainCircuit, CalendarCheck, Sparkles, Map } from 'lucide-react';

const FEATURES = [
  {
    icon: <BrainCircuit size={32} />,
    title: 'AI Preporuke',
    description: 'Bilo da želite romantičnu večeru ili brzi zalogaj, naš AI asistent pronalazi savršeno mjesto na osnovu vaših preferencija.'
  },
  {
    icon: <CalendarCheck size={32} />,
    title: 'Smart Rezervacije',
    description: 'Zaboravite pozive i čekanje. Rezervišite svoj stol u samo nekoliko klikova uz potvrdu u realnom vremenu.'
  },
  {
    icon: <Sparkles size={32} />,
    title: 'Ekskluzivni Pristup',
    description: 'Otključajte skrivene dragulje, posebne ponude i događaje u najboljim sarajevskim restoranima.'
  },
  {
    icon: <Map size={32} />,
    title: 'Lokalni Vodič',
    description: 'Istražite grad kroz hranu uz naše preporuke kurirane od strane pravih kulinarskih stručnjaka.'
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-brand-navy-light relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-brand-orange font-bold uppercase tracking-wider text-sm mb-3">Zašto odabrati Locato</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Budućnost pronalaska restorana</h3>
          <p className="text-white/60 text-lg">
            Locato nije samo imenik, to je vaš lični asistent za nezaboravna kulinarska iskustva u Sarajevu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-brand-card border border-brand-border p-8 rounded-3xl hover:border-brand-orange/50 transition-colors group cursor-default"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-navy border border-brand-border flex items-center justify-center text-brand-orange mb-6 group-hover:scale-110 group-hover:bg-brand-orange/10 transition-all duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
              <p className="text-white/60 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-brand-navy border-t border-brand-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 cursor-pointer mb-6">
              <span className="text-brand-orange text-3xl">🌶️</span>
              <h2 className="text-2xl font-extrabold text-white tracking-widest uppercase">Locato</h2>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              Otkrijte i rezervišite najbolje restorane, kafiće i skrivene dragulje u Sarajevu uz pomoć AI asistenta.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Platforma</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li><Link href="/" className="hover:text-brand-orange transition-colors">Početna</Link></li>
              <li><Link href="/restaurants" className="hover:text-brand-orange transition-colors">Svi Restorani</Link></li>
              <li><Link href="/how-it-works" className="hover:text-brand-orange transition-colors">Kako funkcioniše</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Za Partnere</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li><Link href="/partners" className="hover:text-brand-orange transition-colors">Dodaj Restoran</Link></li>
              <li><Link href="/partners" className="hover:text-brand-orange transition-colors">Business Dashboard</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Marketinške Opcije</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Podrška</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Kompanija</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li><Link href="#" className="hover:text-brand-orange transition-colors">O nama</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Karijere</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Uslovi Korištenja</Link></li>
              <li><Link href="#" className="hover:text-brand-orange transition-colors">Politika Privatnosti</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Locato. Sva prava zadržana.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
            <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

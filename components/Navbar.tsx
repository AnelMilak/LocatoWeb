'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="px-6 py-6 border-b border-brand-border/0 flex items-center justify-between w-full max-w-7xl mx-auto relative z-50">
      <Link href="/" className="flex items-center gap-2 cursor-pointer">
        <span className="text-brand-orange text-3xl">🌶️</span>
        <h1 className="text-2xl font-extrabold text-white tracking-widest uppercase">Locato</h1>
      </Link>
      <nav className="hidden lg:flex gap-8 text-sm font-semibold text-white/80">
        <Link href="/" className="hover:text-brand-orange transition-colors pb-1">Početna</Link>
        <Link href="/restaurants" className="hover:text-brand-orange transition-colors pb-1">Restorani</Link>
        <Link href="/how-it-works" className="hover:text-brand-orange transition-colors pb-1">Kako funkcioniše</Link>
        <Link href="/partners" className="hover:text-brand-orange transition-colors pb-1">Za Partnere</Link>
      </nav>
      <div className="flex items-center gap-4 text-sm font-semibold">
        <button className="text-white hover:text-brand-orange transition-colors">Prijavi se</button>
        <button className="bg-brand-orange hover:bg-brand-orange-dark text-white px-6 py-2.5 rounded-full transition-colors font-bold shadow-lg shadow-brand-orange/20">Registracija</button>
      </div>
    </header>
  );
}

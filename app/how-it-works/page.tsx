import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Features from '@/components/Features';

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-brand-navy font-sans relative overflow-x-hidden">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10 w-full text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Kako Locato <br/><span className="text-brand-orange">Funkcioniše</span></h1>
        <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-16">
          Locato je vaš digitalni kulinarski vodič koji spaja vještačku inteligenciju sa provjerenim recenzijama kako bi vam pružio najbolje preporuke.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left mb-24 relative">
           <div className="absolute top-1/2 left-0 w-full h-1 bg-brand-border/50 -translate-y-1/2 hidden md:block z-0" />
           
           <div className="relative z-10 bg-brand-card p-8 rounded-3xl border border-brand-border h-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-orange/20 mb-6">
                1
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Postavite pitanje</h3>
              <p className="text-white/60 leading-relaxed">Upišite u naš AI pretraživač šta vam se jede, s kim idete i kakav ambijent očekujete. Locato razmišlja kao pravi lokalni vodič.</p>
           </div>
           
           <div className="relative z-10 bg-brand-card p-8 rounded-3xl border border-brand-border h-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-orange/20 mb-6">
                2
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Istražite ponudu</h3>
              <p className="text-white/60 leading-relaxed">Dobijate listu odabranih restorana sa direktnim objašnjenjem zašto su odabrani baš za vas, uključujući trenutne ocjene i udaljenost.</p>
           </div>

           <div className="relative z-10 bg-brand-card p-8 rounded-3xl border border-brand-border h-full">
              <div className="w-16 h-16 rounded-2xl bg-brand-orange text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-orange/20 mb-6">
                3
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Rezervišite</h3>
              <p className="text-white/60 leading-relaxed">Kada odaberete mjesto, u dva klika rezervišite stol za željeno vrijeme. Potvrda stiže direktno u aplikaciju bez pozivanja.</p>
           </div>
        </div>
      </div>

      <Features />
      <Footer />
    </main>
  );
}

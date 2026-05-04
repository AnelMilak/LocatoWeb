'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Loader2 } from 'lucide-react';
import { GoogleGenAI, Type } from '@google/genai';
import { MOCK_RESTAURANTS } from '@/lib/data';

interface Props {
  onResults: (result: { explanation: string; restaurantIds: string[] } | null) => void;
}

export default function HeroSearch({ onResults }: Props) {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      onResults(null);
      return;
    }
    
    setIsLoading(true);
    
    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey) {
        setTimeout(() => {
          onResults({
            explanation: "Našli smo sjajno romantično mjesto s pogledom za tebe, baš kako si tražio/la!",
            restaurantIds: ['2', '3']
          });
          setIsLoading(false);
        }, 1500);
        return;
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const payloadContext = JSON.stringify(
        MOCK_RESTAURANTS.map(r => ({ id: r.id, name: r.name, category: r.category, description: r.description, tags: r.tags, priceRange: r.priceRange }))
      );

      const prompt = `Korisnik traži restoran u Sarajevu i kaže: "${query}". 
Evo baze dostupnih restorana: ${payloadContext}.
Analiziraj šta korisnik želi i odaberi do 3 najprikladnija restorana. 
Vrati JSON sa dva polja: 'explanation' (string, obrazloženje na bosanskom u jednom kratkom prijateljskom pasusu zašto baš ti restorani za korisnikov upit) i 'restaurantIds' (array of strings, ID-evi preporučenih restorana).`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              explanation: { type: Type.STRING },
              restaurantIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["explanation", "restaurantIds"]
          }
        }
      });
      
      if (response.text) {
        const result = JSON.parse(response.text);
        onResults(result);
      }
    } catch (err) {
      console.error(err);
      onResults(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full max-w-2xl z-20 text-left">
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white/60 mb-2 font-medium"
      >
        with AI-powered search
      </motion.p>
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-8 leading-tight"
      >
        Šta ti se danas<br />jede u Sarajevu?
      </motion.h1>
      
      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSearch}
        className="relative group w-full"
      >
        <div className="relative flex items-center bg-brand-navy border border-brand-border rounded-full p-1.5 pl-6 shadow-lg hover:border-brand-border/80 transition-colors">
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Šta ti se danas jede u Sarajevu?"
            className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-white/40 md:text-lg h-12"
          />
          <button 
            type="submit"
            disabled={isLoading}
            className="bg-brand-orange hover:bg-brand-orange-dark text-white rounded-full w-12 h-12 flex items-center justify-center font-bold transition-all duration-300 disabled:opacity-70 shrink-0"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Search size={20} />
            )}
          </button>
        </div>
      </motion.form>
    </div>
  );
}

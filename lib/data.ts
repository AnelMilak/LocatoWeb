import { supabase } from './supabase';

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewsCount: number;
  priceRange: string;
  image: string;
  description: string;
  tags: string[];
  trending: boolean;
  address: string;
  coordinates: { lat: number; lng: number };
}

export const CATEGORIES = [
  { id: 'bosanska', name: 'Bosanska', icon: 'Soup' },
  { id: 'italijanska', name: 'Italijanska', icon: 'Pizza' },
  { id: 'fine_dining', name: 'Fine Dining', icon: 'UtensilsCrossed' },
  { id: 'fast_food', name: 'Fast Food', icon: 'Sandwich' },
  { id: 'kafici', name: 'Kafići', icon: 'Coffee' },
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Ćevabdžinica Željo',
    category: 'Bosanska',
    rating: 4.8,
    reviewsCount: 3420,
    priceRange: '10-20 KM',
    image: 'https://picsum.photos/seed/zeljo/800/600',
    description: 'Najpoznatiji sarajevski ćevapi u srcu Baščaršije. Autentičan ugođaj i brza usluga.',
    tags: ['Tradicionalno', 'Brzo', 'Cijene u sredini'],
    trending: true,
    address: 'Kundurdžiluk 19, Sarajevo',
    coordinates: { lat: 43.8595, lng: 18.4312 },
  },
  {
    id: '2',
    name: 'Trattoria Uno',
    category: 'Italijanska',
    rating: 4.6,
    reviewsCount: 1250,
    priceRange: '20-40 KM',
    image: 'https://picsum.photos/seed/pasta/800/600',
    description: 'Prava italijanska pica iz krušne peći i ručno rađena tjestenina. Romantičan ambijent idealan za parove.',
    tags: ['Pizza', 'Romantično', 'Vino'],
    trending: true,
    address: 'Titova 24, Sarajevo',
    coordinates: { lat: 43.8582, lng: 18.4231 },
  },
  {
    id: '3',
    name: 'Kibe Mahala',
    category: 'Fine Dining',
    rating: 4.9,
    reviewsCount: 890,
    priceRange: '50-120 KM',
    image: 'https://picsum.photos/seed/view/800/600',
    description: 'Ekskluzivni restoran sa najljepšim panoramskim pogledom na Sarajevo. Tradicionalna bosanska jela na moderan način uz vrhunska vina.',
    tags: ['Pogled', 'Luksuzno', 'Rezervacija obavezna'],
    trending: false,
    address: 'Vrbanjuša 164, Sarajevo',
    coordinates: { lat: 43.8681, lng: 18.4325 },
  },
  {
    id: '4',
    name: 'Caffe Tito',
    category: 'Kafići',
    rating: 4.7,
    reviewsCount: 2100,
    priceRange: '5-15 KM',
    image: 'https://picsum.photos/seed/cafe/800/600',
    description: 'Kultni kafić uređen u jugoslovenskom duhu sa velikom ljetnom baštom uz rijeku Miljacku.',
    tags: ['Opušteno', 'Bašta', 'Kafa'],
    trending: false,
    address: 'Zmaja od Bosne 5, Sarajevo',
    coordinates: { lat: 43.8550, lng: 18.4021 },
  },
  {
    id: '5',
    name: 'Metropolis',
    category: 'Fast Food',
    rating: 4.5,
    reviewsCount: 4500,
    priceRange: '15-30 KM',
    image: 'https://picsum.photos/seed/burger/800/600',
    description: 'Moderni restoran brze i ukusne hrane. Odlični burgeri, paste i kolači u centru grada.',
    tags: ['Burgeri', 'Kolači', 'Užurbano'],
    trending: true,
    address: 'Maršala Tita 12, Sarajevo',
    coordinates: { lat: 43.8585, lng: 18.4190 },
  },
  {
    id: '6',
    name: 'Dveri',
    category: 'Bosanska',
    rating: 4.8,
    reviewsCount: 1600,
    priceRange: '25-50 KM',
    image: 'https://picsum.photos/seed/dveri/800/600',
    description: 'Šarmantan restoran ušuškan na Baščaršiji, nudi domaći hljeb i vrhunske specijalitete ispod sača.',
    tags: ['Ugodno', 'Domaća hrana', 'Vino'],
    trending: false,
    address: 'Prote Bakovića 12, Sarajevo',
    coordinates: { lat: 43.8592, lng: 18.4305 },
];

export const getRestaurantsFromDB = async (): Promise<Restaurant[]> => {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*');

  if (error) {
    console.error('Greška pri dohvatanju restorana iz baze:', error);
    return MOCK_RESTAURANTS; // Fallback
  }

  return (data || []).map(r => ({
    id: r.id,
    name: r.name,
    category: r.cuisine || 'Restoran',
    rating: Number(r.rating) || 0,
    reviewsCount: r.review_count || 0,
    priceRange: '10-30 KM', // Simulated
    image: r.image_url || 'https://picsum.photos/seed/default/800/600',
    description: r.description || 'Nema opisa',
    tags: [r.cuisine || 'Hrana', r.is_open ? 'Otvoreno' : 'Zatvoreno'],
    trending: Number(r.rating) >= 4.5, // Simulated trending
    address: r.address || 'Nepoznata adresa',
    coordinates: { lat: 43.8563, lng: 18.4131 } // Simulated coords or parsed if possible
  }));
};

export const getRestaurantById = async (id: string): Promise<Restaurant | null> => {
  const { data, error } = await supabase
    .from('restaurants')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    console.error('Greška pri dohvatanju restorana:', error);
    // Fallback
    return MOCK_RESTAURANTS.find(r => r.id === id) || null;
  }

  return {
    id: data.id,
    name: data.name,
    category: data.cuisine || 'Restoran',
    rating: Number(data.rating) || 0,
    reviewsCount: data.review_count || 0,
    priceRange: '10-30 KM',
    image: data.image_url || 'https://picsum.photos/seed/default/800/600',
    description: data.description || 'Nema opisa',
    tags: [data.cuisine || 'Hrana', data.is_open ? 'Otvoreno' : 'Zatvoreno'],
    trending: Number(data.rating) >= 4.5,
    address: data.address || 'Nepoznata adresa',
    coordinates: { lat: 43.8563, lng: 18.4131 }
  };
};

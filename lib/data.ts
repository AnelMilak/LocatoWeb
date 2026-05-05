import { supabase } from './supabase';

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  tags: string[];
  trending: boolean;
  address: string;
  isOpen: boolean;
  distance: string;
  openingHours: string;
  contactNumber: string;
  websiteUrl: string;
  googleMapsUri: string;
  priceRange: string;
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
    image: 'https://picsum.photos/seed/zeljo/800/600',
    description: 'Najpoznatiji sarajevski ćevapi u srcu Baščaršije. Autentičan ugođaj i brza usluga.',
    tags: ['Tradicionalno', 'Ćevapi', 'Baščaršija'],
    trending: true,
    address: 'Kundurdžiluk 19, Sarajevo',
    isOpen: true,
    distance: '0.1 km',
    openingHours: '08:00 - 23:00',
    contactNumber: '+387 33 537 969',
    websiteUrl: 'https://www.cevabdzinicazeljo.ba',
    googleMapsUri: 'https://maps.google.com/?q=Cevabdzinica+Zeljo',
    priceRange: '10-20 KM',
  },
  {
    id: '2',
    name: 'Trattoria Uno',
    category: 'Italijanska',
    rating: 4.6,
    reviewsCount: 1250,
    image: 'https://picsum.photos/seed/pasta/800/600',
    description: 'Prava italijanska pica iz krušne peći i ručno rađena tjestenina. Romantičan ambijent idealan za parove.',
    tags: ['Pizza', 'Romantično', 'Vino'],
    trending: true,
    address: 'Titova 24, Sarajevo',
    isOpen: true,
    distance: '0.5 km',
    openingHours: '10:00 - 23:00',
    contactNumber: '+387 33 123 456',
    websiteUrl: '',
    googleMapsUri: 'https://maps.google.com/?q=Trattoria+Uno+Sarajevo',
    priceRange: '20-40 KM',
  },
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
    image: r.image_url || 'https://picsum.photos/seed/default/800/600',
    description: r.description || 'Nema opisa',
    tags: r.tags || [r.cuisine || 'Hrana', r.is_open ? 'Otvoreno' : 'Zatvoreno'],
    trending: (r.review_count || 0) >= 1000,
    address: r.address || 'Nepoznata adresa',
    isOpen: r.is_open ?? true,
    distance: r.distance || '',
    openingHours: r.opening_hours || '',
    contactNumber: r.contact_number || '',
    websiteUrl: r.website_url || '',
    googleMapsUri: r.google_maps_uri || '',
    priceRange: r.price_range || '15-30 KM',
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
    image: data.image_url || 'https://picsum.photos/seed/default/800/600',
    description: data.description || 'Nema opisa',
    tags: data.tags || [data.cuisine || 'Hrana', data.is_open ? 'Otvoreno' : 'Zatvoreno'],
    trending: (data.review_count || 0) >= 1000,
    address: data.address || 'Nepoznata adresa',
    isOpen: data.is_open ?? true,
    distance: data.distance || '',
    openingHours: data.opening_hours || '',
    contactNumber: data.contact_number || '',
    websiteUrl: data.website_url || '',
    googleMapsUri: data.google_maps_uri || '',
    priceRange: data.price_range || '15-30 KM',
  };
};

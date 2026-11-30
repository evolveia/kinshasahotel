export type Language = 'fr' | 'en';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  italicWord: string;
  subtitle: string;
  image: string;
  fallbackImage: string;
  alt: string;
}

export interface SuiteItem {
  id: string;
  category: 'room' | 'suite';
  name: string;
  occupancy: string;
  bedding: string;
  highlights: string;
  description: string;
  amenities: string[];
  image: string;
  fallbackImage: string;
  featured?: boolean;
}

export interface DiningVenue {
  id: string;
  index: string;
  name: string;
  cuisine: string;
  hours: string;
  description: string;
  features: string[];
  image: string;
  fallbackImage: string;
}

export interface LandmarkItem {
  name: string;
  distance: string;
  note?: string;
}

export interface ConciergeLead {
  fullName: string;
  email: string;
  phone: string;
  request: string;
  dates: string;
  guests: string;
}

export interface GalleryItem {
  id: string;
  category: 'suites' | 'dining' | 'oasis';
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
}


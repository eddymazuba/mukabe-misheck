export type PageId =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'services'
  | 'testimonials'
  | 'contact';

export type GalleryCategory = 'All' | 'Weddings' | 'Portraits' | 'Events' | 'Artistic';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  year: string;
  location: string;
  imageUrl: string;
  aspect: '4:3' | '3:4';
  story: string;
  client: string;
  exif: {
    camera: string;
    lens: string;
    aperture: string;
    shutter: string;
    iso: string;
  };
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface CommissionRecord {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  year: string;
  deliverable: string;
}

export interface ServicePackage {
  id: string;
  index: string;
  name: string;
  category: Exclude<GalleryCategory, 'All'>;
  summary: string;
  priceZmw: string;
  priceUsd: string;
  duration: string;
  deliverables: string[];
  highlighted?: boolean;
}

export interface SpecialOffering {
  id: string;
  title: string;
  detail: string;
  addOnZmw: string;
  addOnUsd: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  occasion: string;
  location: string;
  year: string;
  outcome: string;
}

export interface JournalPost {
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  takeaway: string;
}

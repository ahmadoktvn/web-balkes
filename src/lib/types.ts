export interface TaglineBlock {
  _key?: string;
  _type: "block";
  children?: Array<{
    _key?: string;
    _type?: string;
    text?: string;
    marks?: string[];
  }>;
}

export interface SiteSettings {
  brandName: string;
  logoUrl?: string;
  faviconUrl?: string;
  taglineRich: TaglineBlock[];
  description: string;
  whatsappNumber: string;
  instagramUrl: string;
  tiktokUrl: string;
  yearbookPortalUrl: string;
  serviceArea: string;
  address: string;
  operatingHours: string;
  email: string;
}

export interface ServicePackage {
  name: string;
  priceLabel: string;
  duration?: string;
  deliverables: string[];
  isPopular?: boolean;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  category: "foto" | "video" | "yearbook";
  shortDescription: string;
  fullDescription: string;
  startingPrice: string;
  coverImage: string;
  coverAlt: string;
  packages: ServicePackage[];
}

export type PortfolioCategory =
  | "Wedding"
  | "Pre-Wedding"
  | "Event"
  | "Food & Product"
  | "Beauty"
  | "Family"
  | "Yearbook";

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  mediaType: "photo" | "video";
  imageUrl: string;
  imageAlt: string;
  videoUrl?: string;
  clientName?: string;
  location?: string;
  description: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  eventType: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

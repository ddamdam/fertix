export type ContractorType = "firma" | "zlota-raczka";

export interface PortfolioPhoto {
  id: string;
  subcategoryId: string;
  src: string;
  caption?: string;
}

export interface GoogleReview {
  authorName: string;
  rating: number;
  text: string;
  relativeTime: string;
  profilePhotoUrl?: string;
}

export interface Company {
  id: string;
  name: string;
  type: ContractorType;
  categoryId: string;
  subcategoryIds: string[];
  city: string;
  phone: string;
  email: string;
  description: string;
  portfolio: PortfolioPhoto[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  googleMapsUrl?: string;
  googlePlaceId?: string;
  googleRating?: number;
  googleReviewCount?: number;
  googleReviews?: GoogleReview[];
  googleReviewsSyncedAt?: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  companyId: string;
  companyName: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

export interface CatalogFilters {
  city: string;
  selectedSubcategoryIds: string[];
  type: string;
  query: string;
  minRating: number;
}

export interface CompanyInsertInput {
  name: string;
  type: ContractorType;
  categoryId: string;
  subcategoryIds: string[];
  city: string;
  phone: string;
  email: string;
  description: string;
  portfolio: PortfolioPhoto[];
  googleMapsUrl?: string;
}

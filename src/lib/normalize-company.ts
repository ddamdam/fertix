import type { Company, GoogleReview, PortfolioPhoto } from "./types";
import { migrateLegacyCategory } from "./categories";
import type { Database } from "./supabase/database.types";

type CompanyRow = Database["public"]["Tables"]["companies"]["Row"];

type LegacyCompany = Partial<Company> & {
  category?: string;
};

function normalizePortfolio(raw: unknown): PortfolioPhoto[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is PortfolioPhoto =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as PortfolioPhoto).id === "string" &&
      typeof (item as PortfolioPhoto).subcategoryId === "string" &&
      typeof (item as PortfolioPhoto).src === "string"
  );
}

function normalizeGoogleReviews(raw: unknown): GoogleReview[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is GoogleReview =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as GoogleReview).authorName === "string" &&
      typeof (item as GoogleReview).rating === "number"
  );
}

export function rowToCompany(row: CompanyRow): Company {
  return {
    id: row.id,
    name: row.name,
    type: row.type as Company["type"],
    categoryId: migrateLegacyCategory(row.category_id),
    subcategoryIds: row.subcategory_ids ?? [],
    city: row.city,
    phone: row.phone,
    email: row.email ?? "",
    description: row.description,
    portfolio: normalizePortfolio(row.portfolio),
    rating: Number(row.rating) || 0,
    reviewCount: row.review_count ?? 0,
    verified: row.verified ?? false,
    googleMapsUrl: row.google_maps_url ?? undefined,
    googlePlaceId: row.google_place_id ?? undefined,
    googleRating: row.google_rating ? Number(row.google_rating) : undefined,
    googleReviewCount: row.google_review_count ?? undefined,
    googleReviews: normalizeGoogleReviews(row.google_reviews),
    googleReviewsSyncedAt: row.google_reviews_synced_at ?? undefined,
    createdAt: row.created_at?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
  };
}

export function companyToRow(company: Company) {
  return {
    id: company.id,
    name: company.name,
    type: company.type,
    category_id: company.categoryId,
    subcategory_ids: company.subcategoryIds,
    city: company.city,
    phone: company.phone,
    email: company.email,
    description: company.description,
    portfolio: company.portfolio as unknown as import("./supabase/database.types").Json,
    rating: company.rating,
    review_count: company.reviewCount,
    verified: company.verified,
    google_maps_url: company.googleMapsUrl ?? null,
    google_place_id: company.googlePlaceId ?? null,
    google_rating: company.googleRating ?? null,
    google_review_count: company.googleReviewCount ?? null,
    google_reviews: (company.googleReviews ?? []) as unknown as import("./supabase/database.types").Json,
    google_reviews_synced_at: company.googleReviewsSyncedAt ?? null,
    created_at: company.createdAt,
  };
}

export function normalizeCompany(raw: LegacyCompany): Company {
  const categoryId = raw.categoryId
    ? migrateLegacyCategory(raw.categoryId)
    : raw.category
      ? migrateLegacyCategory(raw.category)
      : "remonty-wykonczenia";

  return {
    id: raw.id ?? "",
    name: raw.name ?? "",
    type: raw.type ?? "firma",
    categoryId,
    subcategoryIds: Array.isArray(raw.subcategoryIds) ? raw.subcategoryIds : [],
    city: raw.city ?? "",
    phone: raw.phone ?? "",
    email: raw.email ?? "",
    description: raw.description ?? "",
    portfolio: normalizePortfolio(raw.portfolio),
    rating: raw.rating ?? 0,
    reviewCount: raw.reviewCount ?? 0,
    verified: raw.verified ?? false,
    googleMapsUrl: raw.googleMapsUrl,
    googlePlaceId: raw.googlePlaceId,
    googleRating: raw.googleRating,
    googleReviewCount: raw.googleReviewCount,
    googleReviews: raw.googleReviews ?? [],
    googleReviewsSyncedAt: raw.googleReviewsSyncedAt,
    createdAt: raw.createdAt ?? new Date().toISOString().slice(0, 10),
  };
}

export function getDisplayRating(company: Company): {
  rating: number;
  reviewCount: number;
  source: "google" | "fertix";
} {
  if (
    company.googleRating &&
    company.googleRating > 0 &&
    company.googleReviewCount &&
    company.googleReviewCount > 0
  ) {
    return {
      rating: company.googleRating,
      reviewCount: company.googleReviewCount,
      source: "google",
    };
  }

  return {
    rating: company.rating,
    reviewCount: company.reviewCount,
    source: "fertix",
  };
}

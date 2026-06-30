import type { Company, PortfolioPhoto } from "./types";
import { migrateLegacyCategory } from "./categories";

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
    createdAt: raw.createdAt ?? new Date().toISOString().slice(0, 10),
  };
}

import type { Company } from "./types";

export type CatalogSort =
  | "rating-desc"
  | "rating-asc"
  | "name-asc"
  | "name-desc"
  | "city-asc"
  | "city-desc"
  | "reviews-desc";

export const SORT_OPTIONS: { value: CatalogSort; label: string }[] = [
  { value: "rating-desc", label: "Ocena: od najwyższej" },
  { value: "rating-asc", label: "Ocena: od najniższej" },
  { value: "reviews-desc", label: "Najwięcej opinii" },
  { value: "name-asc", label: "Nazwa: A → Z" },
  { value: "name-desc", label: "Nazwa: Z → A" },
  { value: "city-asc", label: "Miasto: A → Z" },
  { value: "city-desc", label: "Miasto: Z → A" },
];

export const DEFAULT_SORT: CatalogSort = "rating-desc";

export function sortCompanies(
  companies: Company[],
  sort: CatalogSort
): Company[] {
  const sorted = [...companies];

  sorted.sort((a, b) => {
    switch (sort) {
      case "rating-desc":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "rating-asc":
        return a.rating - b.rating || a.reviewCount - b.reviewCount;
      case "reviews-desc":
        return b.reviewCount - a.reviewCount || b.rating - a.rating;
      case "name-asc":
        return a.name.localeCompare(b.name, "pl");
      case "name-desc":
        return b.name.localeCompare(a.name, "pl");
      case "city-asc":
        return a.city.localeCompare(b.city, "pl") || a.name.localeCompare(b.name, "pl");
      case "city-desc":
        return b.city.localeCompare(a.city, "pl") || a.name.localeCompare(b.name, "pl");
      default:
        return 0;
    }
  });

  return sorted;
}

export function getSortLabel(sort: CatalogSort): string {
  return SORT_OPTIONS.find((o) => o.value === sort)?.label ?? sort;
}

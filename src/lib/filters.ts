import type { CatalogFilters, Company } from "./types";
import { getSubcategoryById } from "./categories";

export function filterCompanies(
  companies: Company[],
  filters: CatalogFilters
): Company[] {
  return companies.filter((company) => {
    if (filters.city && company.city !== filters.city) return false;
    if (filters.type && company.type !== filters.type) return false;
    if (filters.minRating > 0 && company.rating < filters.minRating) return false;

    if (filters.subcategoryId) {
      if (!company.subcategoryIds.includes(filters.subcategoryId)) return false;
    } else if (filters.categoryId) {
      if (company.categoryId !== filters.categoryId) return false;
    }

    if (filters.query) {
      const q = filters.query.toLowerCase();
      const subLabels = company.subcategoryIds
        .map((id) => getSubcategoryById(id)?.subcategory.label ?? "")
        .join(" ");

      const haystack = [
        company.name,
        company.description,
        company.city,
        subLabels,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

export const EMPTY_FILTERS: CatalogFilters = {
  city: "",
  categoryId: "",
  subcategoryId: "",
  type: "",
  query: "",
  minRating: 0,
};

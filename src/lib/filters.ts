import type { CatalogFilters, Company } from "./types";
import { getSubcategoryById } from "./categories";
import { getDisplayRating } from "./normalize-company";

export function filterCompanies(
  companies: Company[],
  filters: CatalogFilters
): Company[] {
  return companies.filter((company) => {
    if (filters.city && company.city !== filters.city) return false;
    if (filters.type && company.type !== filters.type) return false;
    if (filters.minRating > 0) {
      const { rating } = getDisplayRating(company);
      if (rating < filters.minRating) return false;
    }

    if (filters.selectedSubcategoryIds.length > 0) {
      const matches = company.subcategoryIds.some((id) =>
        filters.selectedSubcategoryIds.includes(id)
      );
      if (!matches) return false;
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
  selectedSubcategoryIds: [],
  type: "",
  query: "",
  minRating: 0,
};

import type { CatalogFilters } from "./types";
import {
  CATEGORY_TREE,
  getSubcategoryLabel,
} from "./categories";
import { getCategoryCheckState } from "./category-filter-utils";
import { CONTRACTOR_TYPES } from "./data";

export interface ActiveFilterChip {
  id: string;
  label: string;
  onRemove: (filters: CatalogFilters) => CatalogFilters;
}

export function getActiveFilterChips(
  filters: CatalogFilters
): ActiveFilterChip[] {
  const chips: ActiveFilterChip[] = [];

  if (filters.query.trim()) {
    chips.push({
      id: "query",
      label: `Szukaj: „${filters.query.trim()}”`,
      onRemove: (f) => ({ ...f, query: "" }),
    });
  }

  if (filters.city) {
    chips.push({
      id: `city-${filters.city}`,
      label: `📍 ${filters.city}`,
      onRemove: (f) => ({ ...f, city: "" }),
    });
  }

  for (const category of CATEGORY_TREE) {
    const state = getCategoryCheckState(
      category.id,
      filters.selectedSubcategoryIds
    );

    if (state === "all") {
      chips.push({
        id: `cat-${category.id}`,
        label: `${category.label} (wszystkie)`,
        onRemove: (f) => ({
          ...f,
          selectedSubcategoryIds: f.selectedSubcategoryIds.filter(
            (id) => !category.subcategories.some((sub) => sub.id === id)
          ),
        }),
      });
    } else if (state === "partial") {
      for (const sub of category.subcategories) {
        if (filters.selectedSubcategoryIds.includes(sub.id)) {
          chips.push({
            id: `sub-${sub.id}`,
            label: getSubcategoryLabel(sub.id),
            onRemove: (f) => ({
              ...f,
              selectedSubcategoryIds: f.selectedSubcategoryIds.filter(
                (id) => id !== sub.id
              ),
            }),
          });
        }
      }
    }
  }

  if (filters.type) {
    const typeLabel =
      CONTRACTOR_TYPES.find((t) => t.value === filters.type)?.label ??
      filters.type;
    chips.push({
      id: `type-${filters.type}`,
      label: typeLabel,
      onRemove: (f) => ({ ...f, type: "" }),
    });
  }

  if (filters.minRating > 0) {
    chips.push({
      id: `rating-${filters.minRating}`,
      label: `Min. ${filters.minRating} ★`,
      onRemove: (f) => ({ ...f, minRating: 0 }),
    });
  }

  return chips;
}

export function hasActiveFilters(filters: CatalogFilters): boolean {
  return getActiveFilterChips(filters).length > 0;
}

import {
  CATEGORY_TREE,
  getSubcategoriesForCategory,
  type CategoryGroup,
} from "./categories";

export type CategoryCheckState = "all" | "none" | "partial";

export function getCategoryCheckState(
  categoryId: string,
  selectedSubcategoryIds: string[]
): CategoryCheckState {
  const subs = getSubcategoriesForCategory(categoryId).map((s) => s.id);
  const selectedCount = subs.filter((id) =>
    selectedSubcategoryIds.includes(id)
  ).length;

  if (selectedCount === 0) return "none";
  if (selectedCount === subs.length) return "all";
  return "partial";
}

export function toggleCategorySelection(
  categoryId: string,
  selectedSubcategoryIds: string[]
): string[] {
  const subs = getSubcategoriesForCategory(categoryId).map((s) => s.id);
  const state = getCategoryCheckState(categoryId, selectedSubcategoryIds);

  if (state === "all") {
    return selectedSubcategoryIds.filter((id) => !subs.includes(id));
  }

  return [...new Set([...selectedSubcategoryIds, ...subs])];
}

export function toggleSubcategorySelection(
  subcategoryId: string,
  selectedSubcategoryIds: string[]
): string[] {
  if (selectedSubcategoryIds.includes(subcategoryId)) {
    return selectedSubcategoryIds.filter((id) => id !== subcategoryId);
  }
  return [...selectedSubcategoryIds, subcategoryId];
}

export function getExpandedCategoryIds(
  selectedSubcategoryIds: string[]
): Set<string> {
  const expanded = new Set<string>();

  for (const category of CATEGORY_TREE) {
    const hasSelected = category.subcategories.some((sub) =>
      selectedSubcategoryIds.includes(sub.id)
    );
    if (hasSelected) expanded.add(category.id);
  }

  return expanded;
}

export function countSelectedInCategory(
  category: CategoryGroup,
  selectedSubcategoryIds: string[]
): number {
  return category.subcategories.filter((sub) =>
    selectedSubcategoryIds.includes(sub.id)
  ).length;
}

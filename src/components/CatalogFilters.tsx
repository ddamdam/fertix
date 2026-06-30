"use client";

import type { CatalogFilters } from "@/lib/types";
import { CATEGORY_TREE, CITIES, CONTRACTOR_TYPES } from "@/lib/data";
import { getSubcategoriesForCategory } from "@/lib/categories";
import { pluralizeWykonawca } from "@/lib/pluralize";

interface CatalogFiltersProps {
  filters: CatalogFilters;
  onChange: (filters: CatalogFilters) => void;
  resultCount: number;
}

const selectClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors hover:border-fertix-black";

const inputClass =
  "w-full border border-fertix-border bg-white px-3 py-2.5 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

export function CatalogFiltersBar({
  filters,
  onChange,
  resultCount,
}: CatalogFiltersProps) {
  const subcategories = filters.categoryId
    ? getSubcategoriesForCategory(filters.categoryId)
    : [];

  function update(partial: Partial<CatalogFilters>) {
    onChange({ ...filters, ...partial });
  }

  function handleCategoryChange(categoryId: string) {
    onChange({
      ...filters,
      categoryId,
      subcategoryId: "",
    });
  }

  function clearFilters() {
    onChange({
      city: "",
      categoryId: "",
      subcategoryId: "",
      type: "",
      query: "",
      minRating: 0,
    });
  }

  const hasActiveFilters =
    filters.city ||
    filters.categoryId ||
    filters.subcategoryId ||
    filters.type ||
    filters.query ||
    filters.minRating > 0;

  return (
    <section className="border-b border-fertix-border bg-white">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-4">
          <input
            type="search"
            placeholder="Szukaj po nazwie, opisie, mieście…"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            className={inputClass}
            aria-label="Szukaj wykonawców"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <select
            value={filters.city}
            onChange={(e) => update({ city: e.target.value })}
            className={selectClass}
            aria-label="Miasto"
          >
            <option value="">Wszystkie miasta</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          <select
            value={filters.categoryId}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className={selectClass}
            aria-label="Kategoria"
          >
            <option value="">Wszystkie kategorie</option>
            {CATEGORY_TREE.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>

          <select
            value={filters.subcategoryId}
            onChange={(e) => update({ subcategoryId: e.target.value })}
            className={selectClass}
            aria-label="Podkategoria"
            disabled={!filters.categoryId}
          >
            <option value="">
              {filters.categoryId
                ? "Wszystkie podkategorie"
                : "Najpierw wybierz kategorię"}
            </option>
            {subcategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <select
            value={filters.type}
            onChange={(e) => update({ type: e.target.value })}
            className={selectClass}
            aria-label="Typ wykonawcy"
          >
            <option value="">Firma i złota rączka</option>
            {CONTRACTOR_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            value={filters.minRating}
            onChange={(e) => update({ minRating: Number(e.target.value) })}
            className={selectClass}
            aria-label="Minimalna ocena"
          >
            <option value={0}>Dowolna ocena</option>
            <option value={4}>Min. 4 gwiazdki</option>
            <option value={4.5}>Min. 4,5 gwiazdki</option>
          </select>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-fertix-muted">
            {resultCount} {pluralizeWykonawca(resultCount)}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-fertix-muted underline-offset-2 transition-colors hover:text-fertix-black hover:underline"
            >
              Wyczyść filtry
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

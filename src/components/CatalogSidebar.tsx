"use client";

import { useState } from "react";
import type { CatalogFilters } from "@/lib/types";
import { CITIES, CONTRACTOR_TYPES } from "@/lib/data";
import { getActiveFilterChips, hasActiveFilters } from "@/lib/active-filters";
import { EMPTY_FILTERS } from "@/lib/filters";
import { pluralizeWykonawca } from "@/lib/pluralize";
import { CategoryFilterTree } from "@/components/CategoryFilterTree";

interface CatalogSidebarProps {
  filters: CatalogFilters;
  onChange: (filters: CatalogFilters) => void;
  resultCount: number;
}

const selectClass =
  "w-full border border-fertix-border bg-white px-3 py-2 text-sm transition-colors hover:border-fertix-black";

const inputClass =
  "w-full border border-fertix-border bg-white px-3 py-2 text-sm transition-colors placeholder:text-fertix-muted hover:border-fertix-black";

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-fertix-border py-4 last:border-b-0">
      <h3 className="mb-3 text-xs font-medium uppercase tracking-wide">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function CatalogSidebar({
  filters,
  onChange,
  resultCount,
}: CatalogSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeChips = getActiveFilterChips(filters);

  function update(partial: Partial<CatalogFilters>) {
    onChange({ ...filters, ...partial });
  }

  const sidebarContent = (
    <>
      <div className="mb-4 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wide">
            🎛️ Filtry
          </h2>
          <p className="mt-1 text-xs text-fertix-muted">
            {resultCount} {pluralizeWykonawca(resultCount)}
          </p>
        </div>
        {hasActiveFilters(filters) && (
          <button
            type="button"
            onClick={() => onChange(EMPTY_FILTERS)}
            className="shrink-0 text-xs text-fertix-muted underline-offset-2 hover:text-fertix-black hover:underline"
          >
            Wyczyść
          </button>
        )}
      </div>

      <FilterSection title="🔍 Szukaj">
        <input
          type="search"
          placeholder="Nazwa, opis…"
          value={filters.query}
          onChange={(e) => update({ query: e.target.value })}
          className={inputClass}
          aria-label="Szukaj wykonawców"
        />
      </FilterSection>

      <FilterSection title="📍 Miasto">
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
      </FilterSection>

      <FilterSection title="📂 Kategorie">
        <CategoryFilterTree
          selectedSubcategoryIds={filters.selectedSubcategoryIds}
          onChange={(ids) => update({ selectedSubcategoryIds: ids })}
        />
      </FilterSection>

      <FilterSection title="👷 Typ wykonawcy">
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
      </FilterSection>

      <FilterSection title="⭐ Ocena">
        <select
          value={filters.minRating}
          onChange={(e) => update({ minRating: Number(e.target.value) })}
          className={selectClass}
          aria-label="Minimalna ocena"
        >
          <option value={0}>Dowolna</option>
          <option value={4}>Min. 4 gwiazdki</option>
          <option value={4.5}>Min. 4,5 gwiazdki</option>
        </select>
      </FilterSection>

      {activeChips.length > 0 && (
        <div className="border-t border-fertix-border pt-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-fertix-muted">
            🏷️ Aktywne
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {activeChips.map((chip) => (
              <li key={chip.id}>
                <button
                  type="button"
                  onClick={() => onChange(chip.onRemove(filters))}
                  className="inline-flex max-w-full items-center gap-1 border border-fertix-black bg-fertix-black px-2 py-0.5 text-left text-[11px] text-white transition-colors hover:bg-white hover:text-fertix-black"
                  aria-label={`Usuń filtr: ${chip.label}`}
                >
                  <span className="truncate">{chip.label}</span>
                  <span aria-hidden>×</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen((o) => !o)}
        className="mb-4 flex w-full items-center justify-between border border-fertix-border px-4 py-3 text-sm font-medium lg:hidden"
        aria-expanded={mobileOpen}
      >
        🎛️ Filtry
        <span className="text-fertix-muted">
          {mobileOpen ? "▲" : "▼"} · {resultCount}
        </span>
      </button>

      <aside
        className={`lg:block ${mobileOpen ? "block" : "hidden"} shrink-0 lg:w-72 xl:w-80`}
      >
        <div className="border border-fertix-border bg-white p-4 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>
    </>
  );
}

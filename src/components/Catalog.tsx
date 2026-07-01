"use client";

import { useEffect, useMemo, useState } from "react";
import { CompanyCard } from "@/components/CompanyCard";
import { CatalogSidebar } from "@/components/CatalogSidebar";
import { ViewToggle } from "@/components/ViewToggle";
import { SortSelect } from "@/components/SortSelect";
import { EMPTY_FILTERS, filterCompanies } from "@/lib/filters";
import type { CatalogViewMode } from "@/lib/catalog-view";
import { getViewGridClass } from "@/lib/catalog-view";
import type { CatalogSort } from "@/lib/sort-companies";
import { DEFAULT_SORT, sortCompanies } from "@/lib/sort-companies";
import type { Company } from "@/lib/types";

const VIEW_STORAGE_KEY = "fertix_catalog_view";
const SORT_STORAGE_KEY = "fertix_catalog_sort";

interface CatalogProps {
  initialCompanies: Company[];
}

function loadViewMode(): CatalogViewMode {
  if (typeof window === "undefined") return "grid-2";
  const stored = localStorage.getItem(VIEW_STORAGE_KEY);
  if (stored === "list" || stored === "grid-2" || stored === "grid-3") {
    return stored;
  }
  return "grid-2";
}

function loadSort(): CatalogSort {
  if (typeof window === "undefined") return DEFAULT_SORT;
  const stored = localStorage.getItem(SORT_STORAGE_KEY);
  const valid = [
    "rating-desc",
    "rating-asc",
    "name-asc",
    "name-desc",
    "city-asc",
    "city-desc",
    "reviews-desc",
  ];
  if (stored && valid.includes(stored)) return stored as CatalogSort;
  return DEFAULT_SORT;
}

export function Catalog({ initialCompanies }: CatalogProps) {
  const [companies] = useState<Company[]>(initialCompanies);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [viewMode, setViewMode] = useState<CatalogViewMode>("grid-2");
  const [sort, setSort] = useState<CatalogSort>(DEFAULT_SORT);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setViewMode(loadViewMode());
    setSort(loadSort());
    setMounted(true);
  }, []);

  function handleViewChange(mode: CatalogViewMode) {
    setViewMode(mode);
    localStorage.setItem(VIEW_STORAGE_KEY, mode);
  }

  function handleSortChange(next: CatalogSort) {
    setSort(next);
    localStorage.setItem(SORT_STORAGE_KEY, next);
  }

  const filtered = useMemo(
    () => filterCompanies(companies, filters),
    [companies, filters]
  );

  const sorted = useMemo(
    () => (viewMode === "list" ? sortCompanies(filtered, sort) : filtered),
    [filtered, sort, viewMode]
  );

  const cardVariant = viewMode === "list" ? "list" : "grid";
  const isList = viewMode === "list";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <CatalogSidebar
          filters={filters}
          onChange={setFilters}
          resultCount={mounted ? filtered.length : 0}
        />

        <section className="min-w-0 flex-1">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-fertix-muted">
              {mounted ? (
                <>
                  Wyniki:{" "}
                  <span className="font-medium text-fertix-black">
                    {sorted.length}
                  </span>
                </>
              ) : (
                "Ładowanie…"
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {isList && mounted && sorted.length > 0 && (
                <SortSelect value={sort} onChange={handleSortChange} />
              )}
              <ViewToggle value={viewMode} onChange={handleViewChange} />
            </div>
          </div>

          {!mounted ? (
            <p className="text-sm text-fertix-muted">Ładowanie katalogu…</p>
          ) : sorted.length === 0 ? (
            <div className="border border-fertix-border p-8 text-center">
              <p className="text-sm font-medium">Brak wyników</p>
              <p className="mt-1 text-sm text-fertix-muted">
                Zmień filtry po lewej stronie lub wyczyść je.
              </p>
            </div>
          ) : (
            <ul className={getViewGridClass(viewMode)}>
              {sorted.map((company) => (
                <li key={company.id} className={isList ? "" : "h-full"}>
                  <CompanyCard company={company} variant={cardVariant} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

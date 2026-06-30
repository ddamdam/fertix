"use client";

import { useEffect, useMemo, useState } from "react";
import { CompanyCard } from "@/components/CompanyCard";
import { CatalogFiltersBar } from "@/components/CatalogFilters";
import { EMPTY_FILTERS, filterCompanies } from "@/lib/filters";
import { getAllCompanies } from "@/lib/storage";

export function Catalog() {
  const [companies, setCompanies] = useState<ReturnType<typeof getAllCompanies>>(
    []
  );
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCompanies(getAllCompanies());
    setMounted(true);
  }, []);

  const filtered = useMemo(
    () => filterCompanies(companies, filters),
    [companies, filters]
  );

  return (
    <>
      <CatalogFiltersBar
        filters={filters}
        onChange={setFilters}
        resultCount={mounted ? filtered.length : 0}
      />

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {!mounted ? (
          <p className="text-sm text-fertix-muted">Ładowanie katalogu…</p>
        ) : filtered.length === 0 ? (
          <div className="border border-fertix-border p-8 text-center">
            <p className="text-sm text-fertix-muted">
              Brak wyników dla wybranych filtrów.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filtered.map((company) => (
              <li key={company.id}>
                <CompanyCard company={company} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

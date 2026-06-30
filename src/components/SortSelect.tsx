import type { CatalogSort } from "@/lib/sort-companies";
import { SORT_OPTIONS } from "@/lib/sort-companies";

interface SortSelectProps {
  value: CatalogSort;
  onChange: (sort: CatalogSort) => void;
}

const selectClass =
  "border border-fertix-border bg-white px-3 py-1.5 text-sm transition-colors hover:border-fertix-black";

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="catalog-sort"
        className="text-xs font-medium uppercase tracking-wide text-fertix-muted"
      >
        Sortuj
      </label>
      <select
        id="catalog-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as CatalogSort)}
        className={selectClass}
        aria-label="Sortowanie wyników"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CATEGORY_TREE, getCategoryEmoji } from "@/lib/categories";
import {
  countSelectedInCategory,
  getCategoryCheckState,
  toggleCategorySelection,
  toggleSubcategorySelection,
} from "@/lib/category-filter-utils";

interface CategoryFilterTreeProps {
  selectedSubcategoryIds: string[];
  onChange: (ids: string[]) => void;
}

function Checkbox({
  checked,
  indeterminate,
  onChange,
  id,
  label,
  className = "",
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: () => void;
  id: string;
  label: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      htmlFor={id}
      className={`flex cursor-pointer items-start gap-2.5 py-1 text-sm transition-colors hover:text-fertix-black ${className}`}
    >
      <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-fertix-black">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          ref={(el) => {
            if (el) el.indeterminate = !!indeterminate;
          }}
          onChange={onChange}
          className="sr-only"
        />
        {indeterminate ? (
          <span className="block h-0.5 w-2 bg-fertix-black" aria-hidden />
        ) : checked ? (
          <span className="text-[10px] font-bold leading-none" aria-hidden>
            ✓
          </span>
        ) : null}
      </span>
      <span className="leading-snug">{label}</span>
    </label>
  );
}

export function CategoryFilterTree({
  selectedSubcategoryIds,
  onChange,
}: CategoryFilterTreeProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  function isExpanded(categoryId: string) {
    return expanded[categoryId] ?? false;
  }

  function toggleExpanded(categoryId: string) {
    setExpanded((prev) => ({
      ...prev,
      [categoryId]: !isExpanded(categoryId),
    }));
  }

  return (
    <div className="space-y-0">
      {CATEGORY_TREE.map((category) => {
        const checkState = getCategoryCheckState(
          category.id,
          selectedSubcategoryIds
        );
        const open = isExpanded(category.id);
        const selectedCount = countSelectedInCategory(
          category,
          selectedSubcategoryIds
        );

        return (
          <div
            key={category.id}
            className="border-b border-fertix-border py-2 last:border-b-0"
          >
            <div className="flex items-start gap-1">
              <button
                type="button"
                onClick={() => toggleExpanded(category.id)}
                className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center text-fertix-muted transition-colors hover:text-fertix-black"
                aria-expanded={open}
                aria-label={
                  open
                    ? `Zwiń ${category.label}`
                    : `Rozwiń ${category.label}`
                }
              >
                <span
                  className={`inline-block text-xs transition-transform ${open ? "rotate-90" : ""}`}
                  aria-hidden
                >
                  ▶
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <Checkbox
                  id={`cat-${category.id}`}
                  checked={checkState === "all"}
                  indeterminate={checkState === "partial"}
                  onChange={() =>
                    onChange(
                      toggleCategorySelection(
                        category.id,
                        selectedSubcategoryIds
                      )
                    )
                  }
                  label={
                    <span className="font-medium">
                      <span className="mr-1" aria-hidden>
                        {getCategoryEmoji(category.id)}
                      </span>
                      {category.label}
                      {selectedCount > 0 && (
                        <span className="ml-1 font-normal text-fertix-muted">
                          ({selectedCount})
                        </span>
                      )}
                    </span>
                  }
                />

                {open && (
                  <div className="ml-6 mt-1 space-y-0.5 border-l border-fertix-border pl-3">
                    {category.subcategories.map((sub) => (
                      <Checkbox
                        key={sub.id}
                        id={`sub-${sub.id}`}
                        checked={selectedSubcategoryIds.includes(sub.id)}
                        onChange={() =>
                          onChange(
                            toggleSubcategorySelection(
                              sub.id,
                              selectedSubcategoryIds
                            )
                          )
                        }
                        label={sub.label}
                        className="text-fertix-muted"
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

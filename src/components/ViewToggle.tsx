import type { CatalogViewMode } from "@/lib/catalog-view";
import { VIEW_MODE_LABELS } from "@/lib/catalog-view";

interface ViewToggleProps {
  value: CatalogViewMode;
  onChange: (mode: CatalogViewMode) => void;
}

const MODES: CatalogViewMode[] = ["list", "grid-2", "grid-3"];

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div
      className="inline-flex border border-fertix-border"
      role="group"
      aria-label="Tryb wyświetlania katalogu"
    >
      {MODES.map((mode) => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            className={`px-3 py-1.5 text-xs font-medium uppercase tracking-wide transition-colors sm:px-4 sm:text-sm sm:normal-case sm:tracking-normal ${
              active
                ? "bg-fertix-black text-white"
                : "bg-white text-fertix-muted hover:text-fertix-black"
            }`}
          >
            {VIEW_MODE_LABELS[mode]}
          </button>
        );
      })}
    </div>
  );
}

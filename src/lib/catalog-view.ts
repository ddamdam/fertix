export type CatalogViewMode = "list" | "grid-2" | "grid-3";

export const VIEW_MODE_LABELS: Record<CatalogViewMode, string> = {
  list: "Lista",
  "grid-2": "2 kolumny",
  "grid-3": "3 kolumny",
};

export function getViewGridClass(mode: CatalogViewMode): string {
  switch (mode) {
    case "list":
      return "grid grid-cols-1 gap-3";
    case "grid-2":
      return "grid grid-cols-1 gap-4 sm:grid-cols-2";
    case "grid-3":
      return "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";
  }
}
